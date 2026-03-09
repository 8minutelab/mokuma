import { useState } from 'react' // 引入 React 狀態管理
import './App.css'

function App() {
  // 這裡是用來儲存客人輸入的資料
  const [name, setName] = useState('')
  const [service, setService] = useState('居家整理')
  const [message, setMessage] = useState('')

  // 當客人撳「WhatsApp 預約」時會執行的動作
  const handleSubmit = (e) => {
    e.preventDefault()
    
    // 你的電話號碼
    const phoneNumber = "85269266852" 
    
    // 組合訊息內容
    const text = `你好，我想預約木熊收納！%0A姓名：${name}%0A服務：${service}%0A備註：${message}`
    
    // 打開 WhatsApp 連結
    window.open(`https://wa.me/${phoneNumber}?text=${text}`, '_blank')
  }

  return (
    <div className="container">
      {/* 導航欄 */}
      <nav className="navbar">
        <div className="logo">Mokuma 木熊收納</div>
        <div className="links">
          <a href="#services">服務介紹</a>
          <a href="#gallery">案例分享</a>
          <a href="#contact">聯絡我們</a>
        </div>
      </nav>

      {/* 主要宣傳區 (Hero Section) */}
      <header className="hero">
        <h1>讓空間重獲自由</h1>
        <p>專業收納整理服務，為您打造舒適的居家環境</p>
        <a href="#contact" className="cta-button">立即預約諮詢</a>
      </header>

      {/* 服務簡介 */}
      <section className="features" id="services">
        <div className="feature-card">
          <h3>🏠 居家整理</h3>
          <p>客廳、臥室、廚房全方位收納規劃。</p>
        </div>
        <div className="feature-card">
          <h3>📦 搬家打包</h3>
          <p>搬家前後的物品分類與歸位服務。</p>
        </div>
        <div className="feature-card">
          <h3>🎓 收納教學</h3>
          <p>一對一指導，教您維持整潔的秘訣。</p>
        </div>
      </section>

      {/* 相簿 (Gallery) - 暫時用假圖 */}
      <section className="gallery-section" id="gallery">
        <h2>✨ 整理案例 Before & After</h2>
        <div className="gallery-grid">
          <div className="gallery-item">
            <img src="kitchen.jpeg" alt="廚房整理前" />
            <p>廚房收納</p>
          </div>
          <div className="gallery-item">
            <img src="bedroom.jpeg" alt="臥室整理後" />
            <p>臥室規劃</p>
          </div>
          <div className="gallery-item">
            <img src="livingroom.jpeg" alt="客廳整理後" />
            <p>客廳改造</p>
          </div>
        </div>
      </section>

      {/* 聯絡表單 (Contact Form) */}
      <section className="contact-section" id="contact">
        <h2>📅 預約諮詢</h2>
        <p>填寫下方資料，我們會盡快透過 WhatsApp 回覆您。</p>
        
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>您的稱呼</label>
            <input 
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="例如：陳小姐" 
              required 
            />
          </div>

          <div className="form-group">
            <label>感興趣的服務</label>
            <select value={service} onChange={(e) => setService(e.target.value)}>
              <option value="居家整理">居家整理</option>
              <option value="搬家打包">搬家打包</option>
              <option value="收納教學">收納教學</option>
              <option value="其他諮詢">其他諮詢</option>
            </select>
          </div>

          <div className="form-group">
            <label>備註 / 需求描述</label>
            <textarea 
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="例如：想整理衣櫃，大約 3 尺寬..." 
              rows="4"
            ></textarea>
          </div>

          <button type="submit" className="whatsapp-button">
            📲 WhatsApp 預約
          </button>
        </form>
      </section>

      <footer className="footer">
        <p>&copy; 2024 Mokuma 木熊收納. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
