// Beep (Web Audio) and vibration used by the rest timer and the camera form check.
let audioContext = null;

export function beep(frequency = 880, duration = 0.18, volume = 0.3) {
  try {
    const AudioCtx = window.AudioContext ?? window.webkitAudioContext;
    audioContext ??= new AudioCtx();
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = 'sine';
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0.0001, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(volume, audioContext.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + duration);
    oscillator.connect(gain).connect(audioContext.destination);
    oscillator.start();
    oscillator.stop(audioContext.currentTime + duration + 0.05);
  } catch {
    // audio not available — ignore
  }
}

export function vibrate(pattern = [250, 120, 250]) {
  try {
    navigator.vibrate?.(pattern);
  } catch {
    // vibration not available — ignore
  }
}
