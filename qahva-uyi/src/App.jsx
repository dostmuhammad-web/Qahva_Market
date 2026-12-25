import { useMemo, useState } from 'react'
import { categories, menuItems, formatPrice } from './data/menu'
import {
  IconBag,
  IconArrow,
  IconClose,
  IconPlus,
  IconMinus,
  IconCheck,
  IconMenu,
  IconPin,
  IconClock,
  ItemArt,
  HeroArt,
} from './components/Icons'
import './App.css'

const stories = [
  { value: '2018', label: 'Birinchi qahvaxona' },
  { value: '100%', label: 'Arabika donalari' },
  { value: '3', label: 'Toshkentdagi maskan' },
]

const steps = [
  {
    number: '01',
    title: 'Donalarni tanlaymiz',
    text: 'Efiopiya, Kolumbiya va Keniyadan kelgan eng sifatli arabika donalarini qo‘lda saralaymiz.',
  },
  {
    number: '02',
    title: 'Kunlik qovuramiz',
    text: 'Har tong kichik partiyalarda qovurib, ta’m va xushbo‘ylikni eng yuqori cho‘qqida saqlaymiz.',
  },
  {
    number: '03',
    title: 'Mehr bilan tayyorlaymiz',
    text: 'Har bir stakan barista tomonidan alohida e’tibor bilan, sizga mos kuchlilikda damlanadi.',
  },
]

const branches = [
  {
    name: 'Yunusobod',
    address: 'Amir Temur shoh ko‘chasi, 107-uy',
    hours: 'Har kuni 08:00 – 23:00',
  },
  {
    name: 'Chilonzor',
    address: 'Bunyodkor shoh ko‘chasi, 15-uy',
    hours: 'Har kuni 09:00 – 22:30',
  },
  {
    name: 'Mirzo Ulug‘bek',
    address: 'Buyuk Ipak Yo‘li ko‘chasi, 42-uy',
    hours: 'Har kuni 08:30 – 23:00',
  },
]

export default function App() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [cart, setCart] = useState([])
  const [cartOpen, setCartOpen] = useState(false)
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [orderNumber, setOrderNumber] = useState(null)

  const visibleItems = useMemo(
    () =>
      activeCategory === 'all'
        ? menuItems
        : menuItems.filter((item) => item.category === activeCategory),
    [activeCategory],
  )

  const cartDetails = useMemo(
    () =>
      cart
        .map((entry) => ({
          ...menuItems.find((item) => item.id === entry.id),
          qty: entry.qty,
        }))
        .filter((item) => item.id),
    [cart],
  )

  const totalCount = cartDetails.reduce((sum, item) => sum + item.qty, 0)
  const totalPrice = cartDetails.reduce((sum, item) => sum + item.price * item.qty, 0)

  function addToCart(id) {
    setOrderNumber(null)
    setCart((prev) => {
      const existing = prev.find((entry) => entry.id === id)
      if (existing) {
        return prev.map((entry) =>
          entry.id === id ? { ...entry, qty: entry.qty + 1 } : entry,
        )
      }
      return [...prev, { id, qty: 1 }]
    })
  }

  function updateQty(id, delta) {
    setCart((prev) =>
      prev
        .map((entry) =>
          entry.id === id ? { ...entry, qty: entry.qty + delta } : entry,
        )
        .filter((entry) => entry.qty > 0),
    )
  }

  function placeOrder() {
    setOrderNumber(`QU-${Math.floor(1000 + Math.random() * 9000)}`)
    setCart([])
  }

  function closeCart() {
    setCartOpen(false)
    setOrderNumber(null)
  }

  const navLinks = [
    { href: '#menu', label: 'Menyu' },
    { href: '#about', label: 'Biz haqimizda' },
    { href: '#craft', label: 'Hunarmandlik' },
    { href: '#contact', label: 'Manzillar' },
  ]

  return (
    <div className="site">
      <header className="navbar">
        <div className="container nav-inner">
          <a className="brand" href="#top" onClick={() => setMobileNavOpen(false)}>
            <span className="brand-mark" aria-hidden="true">☕</span>
            <span className="brand-name">Qahva Uyi</span>
          </a>

          <nav className={`nav-links ${mobileNavOpen ? 'is-open' : ''}`} aria-label="Asosiy menyu">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setMobileNavOpen(false)}>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <button className="cart-button" onClick={() => setCartOpen(true)} aria-label="Savatni ochish">
              <IconBag />
              <span>Savat</span>
              {totalCount > 0 && <span className="cart-badge">{totalCount}</span>}
            </button>
            <button
              className="menu-toggle"
              onClick={() => setMobileNavOpen((open) => !open)}
              aria-label="Menyu"
              aria-expanded={mobileNavOpen}
            >
              {mobileNavOpen ? <IconClose /> : <IconMenu />}
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="container hero-inner">
            <div className="hero-copy">
              <span className="eyebrow">Toshkent · 2018-yildan beri</span>
              <h1>
                Har tong <em>yangi</em> qovurilgan qahva,
                <br /> iliq suhbat uchun joy.
              </h1>
              <p className="hero-lead">
                Tanlangan arabika donalari, hunarmand baristalar va sokin muhit.
                Qahva Uyida har bir stakan o‘z hikoyasini aytadi.
              </p>
              <div className="hero-buttons">
                <a className="btn btn-primary" href="#menu">
                  Menyuni ko‘rish <IconArrow />
                </a>
                <a className="btn btn-ghost" href="#about">
                  Biz haqimizda
                </a>
              </div>
              <div className="hero-note">
                <span className="dot" /> Bugun 08:00 dan boshlab ochiq
              </div>
            </div>
            <div className="hero-visual">
              <HeroArt />
              <div className="floating-card floating-card-top">
                <strong>4.9 / 5</strong>
                <span>Mehmonlar bahosi</span>
              </div>
              <div className="floating-card floating-card-bottom">
                <strong>Har kuni</strong>
                <span>Yangi qovurilgan dona</span>
              </div>
            </div>
          </div>
        </section>

        <section className="stats-strip">
          <div className="container stats-inner">
            {stories.map((stat) => (
              <div className="stat" key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="section menu-section" id="menu">
          <div className="container">
            <div className="section-head">
              <div>
                <span className="eyebrow">Bizning menyu</span>
                <h2>Didga mos stakan toping</h2>
              </div>
              <p>Klassik espressodan tortib, sovuq brew va uy qurilishi shirinliklargacha.</p>
            </div>

            <div className="category-tabs" role="tablist" aria-label="Menyu bo‘limlari">
              {categories.map((category) => (
                <button
                  key={category.id}
                  role="tab"
                  aria-selected={activeCategory === category.id}
                  className={`tab ${activeCategory === category.id ? 'active' : ''}`}
                  onClick={() => setActiveCategory(category.id)}
                >
                  {category.label}
                </button>
              ))}
            </div>

            <div className="menu-grid">
              {visibleItems.map((item) => (
                <article className="menu-card" key={item.id}>
                  <div className={`card-art card-art-${item.category}`}>
                    {item.badge && <span className="card-badge">{item.badge}</span>}
                    <ItemArt category={item.category} />
                  </div>
                  <div className="card-body">
                    <div className="card-title-row">
                      <h3>{item.name}</h3>
                      <span className="card-volume">{item.volume}</span>
                    </div>
                    <p>{item.description}</p>
                    <div className="card-footer">
                      <strong>{formatPrice(item.price)}</strong>
                      <button
                        className="add-button"
                        onClick={() => addToCart(item.id)}
                        aria-label={`${item.name}ni savatga qo‘shish`}
                      >
                        <IconPlus /> Qo‘shish
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section about-section" id="about">
          <div className="container about-inner">
            <div className="about-art">
              <div className="about-circle">
                <span className="about-quote">“</span>
                <p>Yaxshi qahva — bu shunchaki ichimlik emas, kunni boshlash usuli.</p>
                <small>— Qahva Uyi asoschilari</small>
              </div>
              <div className="about-bean bean-one" aria-hidden="true" />
              <div className="about-bean bean-two" aria-hidden="true" />
            </div>
            <div className="about-copy">
              <span className="eyebrow">Bizning hikoya</span>
              <h2>Bir stakandan boshlangan do‘stlik</h2>
              <p>
                2018-yilda kichik bir xonada uchta do‘st yaxshi qahva Toshkentga kerakligini
                o‘ylagan edik. Bugun esa Qahva Uyi — tonggi shoshilishdan tortib kechki
                suhbatgacha, o‘zingizni uyda his qiladigan maskanga aylandi.
              </p>
              <p>
                Biz donalarni bevosita fermerlardan olamiz, kichik partiyalarda qovuramiz
                va har bir buyurtmani siz oldingizda tayyorlaymiz.
              </p>
              <a className="text-link" href="#contact">
                Eng yaqin maskanimizni toping <IconArrow />
              </a>
            </div>
          </div>
        </section>

        <section className="section craft-section" id="craft">
          <div className="container">
            <div className="section-head centered">
              <span className="eyebrow">Hunarmandlik</span>
              <h2>Donadan stakangacha</h2>
              <p>Sifatni uch qadamda ta’minlaymiz — hech qanday shoshilishsiz.</p>
            </div>
            <div className="steps-grid">
              {steps.map((step) => (
                <div className="step-card" key={step.number}>
                  <span className="step-number">{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="container">
            <div className="section-head">
              <div>
                <span className="eyebrow">Bizni toping</span>
                <h2>Qahva Uyi sizni kutadi</h2>
              </div>
              <p>Shaharning uch nuqtasida iliq stol va yangi damlangan qahva tayyor.</p>
            </div>
            <div className="branches-grid">
              {branches.map((branch) => (
                <div className="branch-card" key={branch.name}>
                  <h3>{branch.name}</h3>
                  <p><IconPin /> {branch.address}</p>
                  <p><IconClock /> {branch.hours}</p>
                  <a href="#menu" className="text-link">Menyu va buyurtma <IconArrow size={15} /></a>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <div>
            <a className="brand brand-footer" href="#top">
              <span className="brand-mark" aria-hidden="true">☕</span>
              <span className="brand-name">Qahva Uyi</span>
            </a>
            <p>Har bir stakonda mehr va sifat.</p>
          </div>
          <div className="footer-links">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}>{link.label}</a>
            ))}
          </div>
          <span className="footer-copy">© 2026 Qahva Uyi. Barcha huquqlar himoyalangan.</span>
        </div>
      </footer>

      {cartOpen && (
        <div className="drawer-backdrop" onClick={closeCart}>
          <aside
            className="cart-drawer"
            onClick={(event) => event.stopPropagation()}
            aria-label="Buyurtma savati"
          >
            <div className="drawer-header">
              <h2>Savatingiz</h2>
              <button className="icon-button" onClick={closeCart} aria-label="Yopish">
                <IconClose />
              </button>
            </div>

            {orderNumber ? (
              <div className="order-success">
                <div className="success-icon"><IconCheck size={30} /></div>
                <h3>Buyurtmangiz qabul qilindi!</h3>
                <p>Buyurtma raqami: <strong>{orderNumber}</strong></p>
                <p>Baristamiz tayyorlashni boshladi. Taxminan 10 daqiqada stolingizda bo‘ladi.</p>
                <button className="btn btn-primary" onClick={closeCart}>Yana bir stakan</button>
              </div>
            ) : cartDetails.length === 0 ? (
              <div className="cart-empty">
                <span aria-hidden="true">☕</span>
                <h3>Hozircha savat bo‘sh</h3>
                <p>Menyudan o‘zingizga yoqqan ichimlik yoki shirinlikni qo‘shing.</p>
                <button
                  className="btn btn-primary"
                  onClick={() => {
                    closeCart()
                    document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })
                  }}
                >
                  Menyuga o‘tish
                </button>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {cartDetails.map((item) => (
                    <div className="cart-item" key={item.id}>
                      <div className="cart-item-info">
                        <strong>{item.name}</strong>
                        <span>{formatPrice(item.price)}</span>
                      </div>
                      <div className="qty-controls">
                        <button onClick={() => updateQty(item.id, -1)} aria-label="Kamaytirish">
                          <IconMinus />
                        </button>
                        <span>{item.qty}</span>
                        <button onClick={() => updateQty(item.id, 1)} aria-label="Ko‘paytirish">
                          <IconPlus />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="drawer-footer">
                  <div className="total-row">
                    <span>Jami</span>
                    <strong>{formatPrice(totalPrice)}</strong>
                  </div>
                  <button className="btn btn-primary full-width" onClick={placeOrder}>
                    Buyurtma berish <IconArrow />
                  </button>
                </div>
              </>
            )}
          </aside>
        </div>
      )}
    </div>
  )
}
