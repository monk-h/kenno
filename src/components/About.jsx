import React from 'react'
import './About.css'

const About = () => {
  return (
    <section id="about" className="about">
      <div className="about-container">
        <div className="about-content">
          <div className="about-text">
            <h2 className="about-title">关于肯诺</h2>
            <p className="about-description">
                    ⼗⼋年前，我救助了⼀只名叫贱贱的⼩流浪狗。她不仅仅是⼀只宠物，她成了我家的灵魂。

            </p>
            <p className="about-description">
                    
随着时间推移，看着她⽇复⼀⽇地吃着同样的⼲巴巴的加⼯狗粮，⼼⾥开始觉得不舒服，觉得她很可怜。贱贱也是家⼈，为什么她不能和其他家⼈⼀样吃同样品质的饭菜呢？

            </p>
            <p className="about-description">
                    
                    Kenno Nutrient（肯诺）的诞⽣源于这个简单的问题。这是我对她，也对您的爱⽝的承诺：⽤⼼制作的真材实料，让它们拥有更⻓寿、更健康的⽣活。
                    如果他们是家⼈，就把他们当家⼈⼀样对待。
             </p>
             <p className="about-description">
                    
                    如果他们是家⼈，就把他们当家⼈⼀样对待。
             </p>
            {/* <div className="about-features">
              <div className="about-feature">
                <div className="feature-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M12 2L2 7L12 12L22 7L12 2Z"/>
                    <path d="M2 17L12 22L22 17"/>
                    <path d="M2 12L12 17L22 12"/>
                  </svg>
                </div>
                <h3>新鲜食材</h3>
                <p>每日新鲜采购，确保食材的新鲜度和品质</p>
              </div>
              <div className="about-feature">
                <div className="feature-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <circle cx="12" cy="12" r="10"/>
                    <path d="M12 2V12L16 16"/>
                  </svg>
                </div>
                <h3>营养均衡</h3>
                <p>科学配比，满足犬只日常营养需求</p>
              </div>
              <div className="about-feature">
                <div className="feature-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M18 6L6 18"/>
                    <path d="M6 6L18 18"/>
                  </svg>
                </div>
                <h3>无添加</h3>
                <p>不含防腐剂、人工色素和添加剂</p>
              </div>
            </div> */}
          </div>
          <div className="about-image">
            <div className="about-image-placeholder">
              <img src="/jj.svg" alt="肯诺" className="about-logo" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About

