import React, { useState, useEffect } from 'react'
import './Header.css'

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="header-container">
        <div className="logo">
          <img src="/logo.svg" alt="肯诺 KennoNutrient Logo" className="logo-img" />
          <span className="logo-text">肯诺 KennoNutrient</span>
        </div>
        <nav className="nav">
          <a href="#home" className="nav-link">首页</a>
          <a href="#products" className="nav-link">产品</a>
          <a href="#about" className="nav-link">关于我们</a>
          <a href="#contact" className="nav-link">联系我们</a>
        </nav>
      </div>
    </header>
  )
}

export default Header

