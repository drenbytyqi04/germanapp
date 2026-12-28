"""Records German lines with two free voices: Thorsten and Kerstin (both CC0).

Needs ffmpeg, `pip install piper-tts`, and the voices de_DE-thorsten-high and de_DE-kerstin-low
(each an .onnx and .onnx.json file).

Usage: node scripts/voice-lines.mts | python3 scripts/voice.py <thorsten.onnx> <kerstin.onnx>
Keeps every recording that already exists. Delete a file to record it again.
"""
import json
import subprocess
import sys
import tempfile
from pathlib import Path

from piper_tts import PiperVoice, SynthesisConfig

voices = {"man": PiperVoice.load(sys.argv[1]), "woman": PiperVoice.load(sys.argv[2])}
public = Path(__file__).resolve().parent.parent / "public"
PAUSE = 0.5
# Pads first, because phones often swallow the first moment. Then evens out the loudness for a small speaker.
FILTERS = (
    "adelay=300,highpass=f=80,acompressor=threshold=0.1:ratio=3:attack=5:release=80:makeup=2.5,"
    "alimiter=limit=0.85:level=false"
)


def speak(voice: PiperVoice, text: str, pace: float) -> bytes:
    """16-bit mono samples at the voice's own rate."""
    samples = b""
    for phonemes in voice.phonemize(text):
        audio = voice.phoneme_ids_to_audio(voice.phonemes_to_ids(phonemes), SynthesisConfig(length_scale=pace))
        audio = audio / max(abs(audio).max(), 0.01)
        samples += (audio * 32767).astype("<i2").tobytes() + bytes(2 * int(voice.config.sample_rate * 0.25))
    return samples


lines = json.load(sys.stdin)
for line in lines:
    target = public / line["file"].lstrip("/")
    if target.exists():
        continue
    target.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as folder:
        inputs: list[str] = []
        for index, part in enumerate(line["parts"]):
            voice = voices[part["voice"]]
            raw = Path(folder) / f"{index}.raw"
            raw.write_bytes(speak(voice, part["text"], line["pace"]) + bytes(2 * int(voice.config.sample_rate * PAUSE)))
            inputs += ["-f", "s16le", "-ar", str(voice.config.sample_rate), "-ac", "1", "-i", str(raw)]
        count = len(line["parts"])
        resample = "".join(f"[{i}]aresample=44100[p{i}];" for i in range(count))
        joined = "".join(f"[p{i}]" for i in range(count)) + f"concat=n={count}:v=0:a=1,{FILTERS}"
        subprocess.run(
            ["ffmpeg", "-y", "-loglevel", "error", *inputs, "-filter_complex", resample + joined,
             "-ac", "1", "-b:a", "96k", str(target)],
            check=True,
        )
    print(target.name)
