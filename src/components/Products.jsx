import React from 'react'
import './Products.css'

const Products = () => {
  const products = [
    {
      id: 1,
      name: '糙米冬瓜炖老鸭',
      nameEn: 'Brown Rice & Winter Melon Braised Duck',
      description: '新鲜的鸭肉搭配冬瓜和各种新鲜蔬菜，清润祛湿，降火去泪痕',
      features: ['清润', '降火', '泪痕友好'],
      image: '/products/product-01.svg'
    },
    {
      id: 2,
      name: '土豆胡萝卜焖牛肉',
      nameEn: 'Hearty Beef Stew with Potato & Carrot',
      description: '优质牛肉搭配营养蔬菜，高蛋白低脂肪，增强肌肉力量',
      features: ['高蛋白', '低脂肪', '增强体质'],
      image: '/products/product-02.svg'
    },
    {
      id: 3,
      name: '香菇豌豆炖香鸡',
      nameEn: 'Savory Chicken Stew with Shiitake & Peas',
      description: '新鲜鸡肉配多种时令蔬菜，富含维生素和纤维，促进消化健康',
      features: ['低敏', '低脂肪', '易消化'],
      image: '/products/product-03.svg'
    },
    {
      id: 4,
      name: '西兰花土豆烩鲭鱼',
      nameEn: 'Mackerel Stew with Broccoli & Potato',
      description: '新鲜鲭鱼配蔬菜，富含Omega-3，有益皮肤和毛发健康',
      features: ['Omega-3', '美毛护肤', '增强免疫力'],
      image: '/products/product-04.svg'
    }
  ]

  return (
    <section id="products" className="products">
      <div className="products-container">
        <div className="section-header">
          <h2 className="section-title">犬鲜食系列</h2>
          <p className="section-subtitle">四个精心调配的口味，满足您爱犬的不同需求</p>
        </div>
        <div className="products-grid">
          {products.map((product, index) => (
            <div 
              key={product.id} 
              className="product-card"
            >
              <div className="product-number">0{product.id}</div>
              <img src={product.image} alt={product.name} className="product-image" />
              <div className="product-content">
                <h3 className="product-name">{product.name}</h3>
                <p className="product-name-en">{product.nameEn}</p>
                <p className="product-description">{product.description}</p>
                <div className="product-features">
                  {product.features.map((feature, idx) => (
                    <span key={idx} className="product-feature-tag">{feature}</span>
                  ))}
                </div>
                <div className="product-action">
                  <button className="product-btn">了解更多</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Products

