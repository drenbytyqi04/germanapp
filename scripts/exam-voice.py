"""Records the examiner's fixed lines with a free German voice (Thorsten, CC0).

Needs ffmpeg, `pip install piper-tts`, and the voice de_DE-thorsten-high (.onnx and .onnx.json).

Usage: node -p 'JSON.stringify(require("./content/exam/voice.ts").examVoice)' \
         | python3 scripts/exam-voice.py <voice.onnx>
"""
import json
import subprocess
import sys
import tempfile
import wave
from pathlib import Path

from piper_tts import PiperVoice, SynthesisConfig

voice = PiperVoice.load(sys.argv[1])
public = Path(__file__).resolve().parent.parent / "public"
# A little slower than usual, for learners.
config = SynthesisConfig(length_scale=1.2)
# The same loudness for every line, clear on a small speaker. Phones often swallow the first moment.
FILTERS = "adelay=300,highpass=f=80,acompressor=threshold=0.1:ratio=3:attack=5:release=80:makeup=2.5,alimiter=limit=0.85:level=false"

for line in json.load(sys.stdin):
    target = public / line["file"].lstrip("/")
    target.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.NamedTemporaryFile(suffix=".wav") as raw:
        with wave.open(raw.name, "wb") as out:
            voice.synthesize_wav(line["text"], out, syn_config=config)
        subprocess.run(
            ["ffmpeg", "-y", "-loglevel", "error", "-i", raw.name, "-af", FILTERS,
             "-ar", "44100", "-ac", "1", "-b:a", "96k", str(target)],
            check=True,
        )
    print(target.name, line["text"])
