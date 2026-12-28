/** iPhones speak only after a tap. Call this in the tap itself, before waiting for the server. */
export function allowSpeaking() {
  if (!window.speechSynthesis) return;
  const silence = new SpeechSynthesisUtterance(" ");
  silence.volume = 0;
  window.speechSynthesis.speak(silence);
}

/**
 * Reads the examiner's line with a German voice of the phone itself, until a speech provider
 * is chosen. Resolves when it ends, or at once when the device has no German voice.
 */
export function speak(text: string): Promise<void> {
  return new Promise((resolve) => {
    const voice = window.speechSynthesis?.getVoices().find((v) => v.lang.toLowerCase().startsWith("de"));
    if (!voice) return resolve();
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.voice = voice;
    utterance.lang = voice.lang;
    utterance.rate = 0.95;
    utterance.onend = utterance.onerror = () => resolve();
    // Some browsers stay silent without saying so, or never report the end.
    const silent = setTimeout(resolve, 2000);
    utterance.onstart = () => clearTimeout(silent);
    setTimeout(resolve, 3000 + text.length * 120);
    window.speechSynthesis.speak(utterance);
  });
}

export function stopSpeaking() {
  window.speechSynthesis?.cancel();
}
