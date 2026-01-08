import React from 'react'
import './Hero.css'

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-background">
        <img src="/hero.svg" alt="肯诺" className="hero-bg-image" />
      </div>
      <div className="hero-overlay"></div>
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-logo">
            <img src="/logo.svg" alt="肯诺 KennoNutrient Logo" className="hero-logo-img" />
          </div>
          <h1 className="hero-title">
            <span className="hero-title-main">更多美好时光</span>
            <span className="hero-title-sub">由此开启</span>
          </h1>
          <p className="hero-description">
            为您的爱犬提供新鲜、营养、健康的鲜食
            <br />
            四个精心调配的口味，满足不同需求
          </p>
          <div className="hero-buttons">
            <a href="#products" className="btn btn-primary">查看产品</a>
            <a href="#about" className="btn btn-secondary">了解更多</a>
          </div>
        </div>
        <div className="hero-image">
          <div className="hero-decoration">
            <img src="/logo.svg" alt="肯诺" className="hero-decoration-logo" />
          </div>
        </div>
      </div>
      <div className="hero-wave">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,60 C300,100 600,20 900,60 C1050,80 1150,40 1200,60 L1200,120 L0,120 Z" fill="var(--bg-light)"></path>
        </svg>
      </div>
    </section>
  )
}

export default Hero

