
import { NavLink } from 'react-router'
import './Header.css'

function Header() {
  return (
    <header className="header">
      <nav className="navbar">

        <NavLink to="/" end className="nav-logo">
          최원빈 / Portfolio
        </NavLink>

        <NavLink to="/portfolio" className="nav-link">
          Portfolio
        </NavLink>

      </nav>
    </header>
  )
}

export default Header