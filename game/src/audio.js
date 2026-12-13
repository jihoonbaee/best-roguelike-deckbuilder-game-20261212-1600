let lanternAudioContext;
let soundMuted = false;

function playLanternTone(event) {
  if (soundMuted) return;
  try {
    lanternAudioContext ||= new (window.AudioContext || window.webkitAudioContext)();
    if (lanternAudioContext.state === 'suspended') lanternAudioContext.resume();
    const tones = { card: [440, 660], hit: [130, 55], block: [260, 520], victory: [440, 554, 660, 880], defeat: [220, 165, 110] };
    const now = lanternAudioContext.currentTime;
    (tones[event] || tones.card).forEach((frequency, i) => {
      const osc = lanternAudioContext.createOscillator();
      const gain = lanternAudioContext.createGain();
      osc.type = event === 'hit' ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(frequency, now + i * 0.065);
      gain.gain.setValueAtTime(0.0001, now + i * 0.065);
      gain.gain.exponentialRampToValueAtTime(0.06, now + i * 0.065 + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.065 + 0.2);
      osc.connect(gain).connect(lanternAudioContext.destination);
      osc.start(now + i * 0.065);
      osc.stop(now + i * 0.065 + 0.22);
    });
  } catch { /* Silent play is supported when audio is unavailable. */ }
}

function toggleSound() { soundMuted = !soundMuted; return soundMuted; }

Object.assign(Brine, { sound: playLanternTone, toggleSound, isMuted: () => soundMuted });
