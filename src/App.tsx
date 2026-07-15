import { useEffect, useState } from 'react'
import { BrowserShell } from './browser/BrowserShell'
import { ElsewhereProvider, useElsewhere } from './state/ElsewhereContext'

function Experience() {
  const { progress } = useElsewhere()
  const [online, setOnline] = useState(navigator.onLine)
  useEffect(() => {
    const update = () => setOnline(navigator.onLine)
    window.addEventListener('online', update); window.addEventListener('offline', update)
    return () => { window.removeEventListener('online', update); window.removeEventListener('offline', update) }
  }, [])
  useEffect(() => {
    if (!progress.settings.sound) return
    const click = (event: MouseEvent) => {
      if (!(event.target as HTMLElement).closest('button,a')) return
      const Context = window.AudioContext
      if (!Context) return
      const context = new Context()
      const oscillator = context.createOscillator(); const gain = context.createGain()
      oscillator.frequency.value = 520; gain.gain.setValueAtTime(0.025, context.currentTime); gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.035)
      oscillator.connect(gain); gain.connect(context.destination); oscillator.start(); oscillator.stop(context.currentTime + 0.04)
      oscillator.addEventListener('ended', () => context.close())
    }
    window.addEventListener('click', click)
    return () => window.removeEventListener('click', click)
  }, [progress.settings.sound])
  return <>{!online && <div className="offline-banner" role="status">Local index available · External connection offline</div>}<BrowserShell /></>
}

export function App() {
  return <ElsewhereProvider><Experience /></ElsewhereProvider>
}
