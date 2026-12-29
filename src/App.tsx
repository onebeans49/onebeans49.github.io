import { HashRouter, Routes, Route } from 'react-router'

import Header from './components/Header'
import Sidebar from './components/Sidebar'

import Home from './pages/Home'
import Portfolio from './pages/Portfolio'

import './App.css'

function App() {
  return (
    <HashRouter>
      <Header />

      <div className="container">
        <Sidebar />

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/portfolio" element={<Portfolio />} />
          </Routes>
        </main>
      </div>
    </HashRouter>
  )
}

export default App