import React, { useEffect, useRef, useState } from "react";

let audioCtx = null;
let masterGain = null;
let reverbSend = null;
const NOTES = [146.83, 164.81, 196, 220, 261.63, 293.66, 329.63, 392];
const RESONANCES = [
  { frequency: 100, q: 1.2, gain: 0.5 },
  { frequency: 220, q: 2, gain: 0.3 },
];
let noteIndex = 0;

function ensureAudioGraph() {
  try {
    if (!audioCtx) {
      const AudioCtor = window.AudioContext ?? window.webkitAudioContext;
      if (!AudioCtor) return null;

      audioCtx = new AudioCtor();
      masterGain = audioCtx.createGain();
      masterGain.gain.value = 1;

      const compressor = audioCtx.createDynamicsCompressor();
      compressor.threshold.value = -14;
      compressor.knee.value = 12;
      compressor.ratio.value = 4;
      compressor.attack.value = 0.006;
      compressor.release.value = 0.22;

      masterGain.connect(compressor);
      compressor.connect(audioCtx.destination);

      const impulseLength = Math.floor(2.2 * audioCtx.sampleRate);
      const impulse = audioCtx.createBuffer(2, impulseLength, audioCtx.sampleRate);
      for (let ch = 0; ch < 2; ch += 1) {
        const data = impulse.getChannelData(ch);
        for (let i = 0; i < impulseLength; i += 1) {
          data[i] = (2 * Math.random() - 1) * Math.pow(1 - i / impulseLength, 1.8);
        }
      }
      const convolver = audioCtx.createConvolver();
      convolver.buffer = impulse;
      reverbSend = audioCtx.createGain();
      reverbSend.gain.value = 0.42;
      reverbSend.connect(convolver);
      convolver.connect(masterGain);
    }

    if (audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  } catch {
    return null;
  }
}

function playPluck(displacement) {
  const ctx = ensureAudioGraph();
  if (!ctx || !masterGain || !reverbSend || ctx.state !== "running") return;

  const intensity = Math.min(Math.abs(displacement) / 60, 1);
  if (intensity < 0.05) return;

  noteIndex = (noteIndex + 1 + Math.floor(2 * Math.random())) % NOTES.length;
  const detune = 1 + (2 * Math.random() - 1) * 0.004;
  const freq = NOTES[noteIndex] * detune;
  const sr = ctx.sampleRate;
  const period = Math.max(2, Math.floor(sr / freq));
  const length = Math.floor(3.2 * sr);
  const buffer = ctx.createBuffer(1, length, sr);
  const channel = buffer.getChannelData(0);
  const delayLine = new Float32Array(period);

  let lp = 0;
  const initCoeff = 0.1 + 0.12 * intensity;
  for (let i = 0; i < period; i += 1) {
    const noise = 2 * Math.random() - 1;
    lp += (noise - lp) * initCoeff;
    delayLine[i] = lp * Math.min(1, i / (0.4 * period));
  }

  const damping = 0.996 - (1 - intensity) * 0.003;
  let ptr = 0;
  let prev = 0;
  for (let i = 0; i < length; i += 1) {
    const sample = delayLine[ptr];
    const filtered = 0.75 * ((sample + delayLine[(ptr + 1) % period]) * 0.5) + 0.25 * prev;
    prev = filtered;
    delayLine[ptr] = filtered * damping;
    channel[i] = sample;
    ptr = (ptr + 1) % period;
  }

  const source = ctx.createBufferSource();
  source.buffer = buffer;

  const lowpass = ctx.createBiquadFilter();
  lowpass.type = "lowpass";
  lowpass.frequency.value = 750 + 700 * intensity;
  lowpass.Q.value = 0.5;

  const highpass = ctx.createBiquadFilter();
  highpass.type = "highpass";
  highpass.frequency.value = 70;

  source.connect(lowpass);
  lowpass.connect(highpass);

  const bodySum = ctx.createGain();
  bodySum.gain.value = 1;
  highpass.connect(bodySum);

  RESONANCES.forEach(({ frequency, q, gain }) => {
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = frequency;
    bp.Q.value = q;
    const g = ctx.createGain();
    g.gain.value = gain;
    highpass.connect(bp);
    bp.connect(g);
    g.connect(bodySum);
  });

  const env = ctx.createGain();
  const peak = 0.16 + 0.34 * intensity;
  const now = ctx.currentTime;
  env.gain.setValueAtTime(1e-4, now);
  env.gain.exponentialRampToValueAtTime(peak, now + 0.025);
  env.gain.exponentialRampToValueAtTime(0.45 * peak, now + 0.6);
  env.gain.exponentialRampToValueAtTime(1e-4, now + 3.2);
  bodySum.connect(env);

  const panner = ctx.createStereoPanner?.();
  if (panner) {
    panner.pan.value = (2 * Math.random() - 1) * 0.35;
    env.connect(panner);
    panner.connect(masterGain);
    panner.connect(reverbSend);
  } else {
    env.connect(masterGain);
    env.connect(reverbSend);
  }

  source.start(now);
  source.stop(now + 3.2);
  source.onended = () => {
    source.disconnect();
    lowpass.disconnect();
    highpass.disconnect();
    bodySum.disconnect();
    env.disconnect();
    panner?.disconnect();
  };
}

export default function PluckStringLine({
  strokeColor = "rgba(255, 255, 255, 0.4)",
  strokeWidth = 1,
  sound = true,
}) {
  const containerRef = useRef(null);
  const pathRef = useRef(null);
  const displacementRef = useRef(0);
  const rafRef = useRef(null);
  const angleRef = useRef(Math.PI / 2);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    const frame = window.requestAnimationFrame(update);
    mq.addEventListener("change", update);
    return () => {
      window.cancelAnimationFrame(frame);
      mq.removeEventListener("change", update);
    };
  }, []);

  const drawCurve = (offset) => {
    const path = pathRef.current;
    const wrapper = containerRef.current;
    if (!path || !wrapper) return;
    const width = wrapper.offsetWidth;
    path.setAttributeNS(null, "d", `M 0 50 Q ${0.5 * width} ${50 + offset} ${width} 50`);
  };

  useEffect(() => {
    drawCurve(reducedMotion ? 0 : displacementRef.current);
    const onResize = () => drawCurve(reducedMotion ? 0 : displacementRef.current);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
    };
  }, [reducedMotion]);

  const holdFrame = () => {
    if (rafRef.current != null) {
      cancelAnimationFrame(rafRef.current);
      angleRef.current = Math.PI / 2;
    }
    rafRef.current = requestAnimationFrame(holdFrame);
  };

  const releaseSpring = () => {
    drawCurve(displacementRef.current * Math.sin(angleRef.current));
    displacementRef.current *= 0.95;
    angleRef.current += 0.5;
    if (Math.abs(displacementRef.current) > 0.1) {
      rafRef.current = requestAnimationFrame(releaseSpring);
    } else {
      angleRef.current = Math.PI / 2;
      displacementRef.current = 0;
    }
  };

  return (
    <div ref={containerRef} className="w-full">
      <div className="string-line">
        <span
          className="box"
          onMouseEnter={reducedMotion ? undefined : holdFrame}
          onMouseLeave={
            reducedMotion
              ? undefined
              : () => {
                  if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
                  if (sound) playPluck(displacementRef.current);
                  releaseSpring();
                }
          }
          onMouseMove={
            reducedMotion
              ? undefined
              : (e) => {
                  displacementRef.current += e.movementY / 2;
                  drawCurve(displacementRef.current);
                }
          }
        />
        <svg width="100%" height="100" aria-hidden="true">
          <path ref={pathRef} strokeWidth={strokeWidth} fill="none" style={{ stroke: strokeColor }} />
        </svg>
      </div>
    </div>
  );
}
