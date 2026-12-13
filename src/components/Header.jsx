import { useEffect, useState } from 'react'
import { RELEASES } from '../links'

function initialTheme() {
  try {
    const saved = localStorage.getItem('pp-theme')
    if (saved) return saved
  } catch {
    // storage can be blocked
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export default function Header() {
  const [theme, setTheme] = useState(initialTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    try {
      localStorage.setItem('pp-theme', next)
    } catch {
      // the choice just won't be remembered
    }
  }

  return (
    <header className="header">
      <div className="wrap header-row">
        <a href="#top" className="brand">
          <img src="/assets/icon.png" alt="" width="32" height="32" />
          PennyPilot
        </a>
        <nav aria-label="Main">
          <a className="nav-extra" href="#features">Features</a>
          <a className="nav-extra" href="#limits">Alpha limits</a>
          <a className="nav-extra" href="#get">Install</a>
          <button type="button" onClick={toggle}>
            {theme === 'dark' ? 'Light mode' : 'Dark mode'}
          </button>
        </nav>
      </div>
    </header>
  )
}

export function DownloadButton() {
  return <a className="button" href={RELEASES}>Download from GitHub</a>
}
