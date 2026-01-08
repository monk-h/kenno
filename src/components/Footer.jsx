import React from 'react'
import './Footer.css'

const Footer = () => {
  return (
    <footer id="contact" className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              <img src="/logo.svg" alt="肯诺 Logo" className="footer-logo-img" />
              <h3>肯诺 KennoNutrient</h3>
            </div>
            <p className="footer-description">
              为您的爱犬提供新鲜、营养、健康的鲜食
            </p>
          </div>
          <div className="footer-section">
            <h4 className="footer-title">产品</h4>
            <ul className="footer-links">
              <li><a href="#products">糙米冬瓜炖老鸭</a></li>
              <li><a href="#products">土豆胡萝卜焖牛肉</a></li>
              <li><a href="#products">香菇豌豆炖香鸡</a></li>
              <li><a href="#products">西兰花土豆烩鲭鱼</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4 className="footer-title">关于</h4>
            <ul className="footer-links">
              <li><a href="#about">关于我们</a></li>
              <li><a href="#contact">联系我们</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4 className="footer-title">联系方式</h4>
            <ul className="footer-contact">
              <li>📧 monkfun777@gmail.com</li>
              <li>📍 中国</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 肯诺 KennoNutrient. 保留所有权利.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

