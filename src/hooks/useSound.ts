import { useCallback, useRef, useState } from 'react'

export function useSound() {
  const [soundOn, setSoundOn] = useState(false)
  const actxRef = useRef<AudioContext | null>(null)

  const toggleSound = useCallback(() => {
    setSoundOn(prev => {
      const next = !prev
      if (next && !actxRef.current) {
        actxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)()
      }
      return next
    })
  }, [])

  const noiseBurst = useCallback((dur: number, freqStart: number, freqEnd: number, vol: number) => {
    if (!actxRef.current) return
    const actx = actxRef.current
    const bufSize = actx.sampleRate * dur
    const buf = actx.createBuffer(1, bufSize, actx.sampleRate)
    const data = buf.getChannelData(0)
    for (let i = 0; i < bufSize; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / bufSize)
    const src = actx.createBufferSource()
    src.buffer = buf
    const flt = actx.createBiquadFilter()
    flt.type = 'bandpass'
    flt.frequency.setValueAtTime(freqStart, actx.currentTime)
    flt.frequency.linearRampToValueAtTime(freqEnd, actx.currentTime + dur)
    const gain = actx.createGain()
    gain.gain.setValueAtTime(vol, actx.currentTime)
    gain.gain.linearRampToValueAtTime(0, actx.currentTime + dur)
    src.connect(flt).connect(gain).connect(actx.destination)
    src.start()
  }, [])

  const playFlipSound = useCallback(() => {
    if (!soundOn) return
    noiseBurst(0.35, 1800, 600, 0.18)
  }, [soundOn, noiseBurst])

  const playOpenSound = useCallback(() => {
    if (!soundOn) return
    noiseBurst(0.6, 900, 2200, 0.14)
  }, [soundOn, noiseBurst])

  return { soundOn, toggleSound, playFlipSound, playOpenSound }
}
