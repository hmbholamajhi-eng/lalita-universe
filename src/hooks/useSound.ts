import { useCallback, useRef } from 'react';

type Cue = 'type' | 'stamp' | 'alarm' | 'tick' | 'ding';

/**
 * Tiny synthesised sound effects (Web Audio). No audio files are bundled.
 * Silent unless `enabled` is true — the visitor has to switch them on.
 */
export function useSound(enabled: boolean) {
  const ctxRef = useRef<AudioContext | null>(null);

  const ctx = () => {
    if (!ctxRef.current) {
      const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctor) return null;
      ctxRef.current = new Ctor();
    }
    if (ctxRef.current.state === 'suspended') void ctxRef.current.resume();
    return ctxRef.current;
  };

  return useCallback(
    (cue: Cue) => {
      if (!enabled) return;
      const ac = ctx();
      if (!ac) return;
      const now = ac.currentTime;
      const gain = ac.createGain();
      gain.connect(ac.destination);

      if (cue === 'stamp') {
        // low thud + noise burst
        const osc = ac.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(140, now);
        osc.frequency.exponentialRampToValueAtTime(40, now + 0.18);
        gain.gain.setValueAtTime(0.5, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
        osc.connect(gain);
        osc.start(now);
        osc.stop(now + 0.26);
        const buf = ac.createBuffer(1, ac.sampleRate * 0.08, ac.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
        const src = ac.createBufferSource();
        const ng = ac.createGain();
        ng.gain.value = 0.25;
        src.buffer = buf;
        src.connect(ng).connect(ac.destination);
        src.start(now);
        return;
      }

      const osc = ac.createOscillator();
      osc.connect(gain);
      if (cue === 'type' || cue === 'tick') {
        osc.type = 'square';
        osc.frequency.setValueAtTime(cue === 'type' ? 1800 + Math.random() * 600 : 900, now);
        gain.gain.setValueAtTime(0.04, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.03);
        osc.start(now);
        osc.stop(now + 0.035);
      } else if (cue === 'alarm') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.linearRampToValueAtTime(780, now + 0.25);
        osc.frequency.linearRampToValueAtTime(520, now + 0.5);
        gain.gain.setValueAtTime(0.06, now);
        gain.gain.linearRampToValueAtTime(0, now + 0.55);
        osc.start(now);
        osc.stop(now + 0.56);
      } else {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(1320, now);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);
        osc.start(now);
        osc.stop(now + 0.62);
      }
    },
    [enabled],
  );
}
