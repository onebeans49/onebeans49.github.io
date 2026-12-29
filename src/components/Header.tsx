import { useState, useEffect } from 'react'
import { NavLink } from 'react-router'
import { FiSun, FiMoon } from 'react-icons/fi'

import './Header.css'

function Header() {
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem('theme') === 'dark'
  })

  useEffect(() => {
    const theme = isDark ? 'dark' : 'light'

    document.documentElement.dataset.theme = theme

    localStorage.setItem('theme', theme)
  }, [isDark])

  return (
    <header className="header">
      <nav className="navbar">

        <NavLink to="/" end className="nav-logo">
          최원빈 / Portfolio
        </NavLink>

        <NavLink to="/portfolio" className="nav-link">
          Portfolio
        </NavLink>

        <button
          type="button"
          className="theme-toggle"
          onClick={() => setIsDark((prev) => !prev)}
          aria-label={isDark ? '라이트 모드 전환' : '다크 모드 전환'}
        >
          {isDark ? <FiSun /> : <FiMoon />}
        </button>

      </nav>
    </header>
  )
}

export default Header