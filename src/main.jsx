import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './style.css'

const email = 'jenishpadashala12@gmail.com'
const whatsappMessage = encodeURIComponent(
  'Hi Jenu,\n\nI visited the Avenro Studio portfolio and would like to discuss a project.\n\nBusiness name: \nWhat I need: \nTimeline: '
)
const whatsapp = `https://wa.me/919327572579?text=${whatsappMessage}`
const founder = 'https://www.instagram.com/jenu_patel786/'
const projects = [
  { name: 'Brahmani Electric', category: 'Logo design', images: ['brahmani', 'brahmani-alt'], description: 'A bold B and a lightning bolt form the central mark. The second exploration adds a circular frame and brings the yellow accent forward.' },
  { name: 'Shubh', category: 'Monogram design', images: ['shubh'], description: 'Interlocking S and B letterforms create a compact monogram, shown here in a dimensional presentation against a muted brown background.' },
]

function ContactForm() {
  const [enabled, setEnabled] = useState(false)
  const [pending, setPending] = useState(false)
  const [status, setStatus] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    fetch('/api/health', { signal: controller.signal })
      .then(response => response.json())
      .then(data => setEnabled(data.inquiriesEnabled === true))
      .catch(() => {})
    return () => controller.abort()
  }, [])

  async function submit(event) {
    event.preventDefault()
    const form = event.currentTarget
    setPending(true)
    setStatus('')
    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      })
      const data = await response.json()
      setStatus(data.message)
      if (response.ok) form.reset()
    } catch {
      setStatus('The form is unavailable right now. Please use email or WhatsApp.')
    } finally {
      setPending(false)
    }
  }

  if (!enabled) return null

  return <form onSubmit={submit}>
    <label>Name<input name="name" autoComplete="name" required maxLength={100} /></label>
    <label>Email<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
    <label>Your project<textarea name="message" required minLength={10} maxLength={2000} rows={4} /></label>
    <div hidden><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
    <button className="button" disabled={pending}>{pending ? 'Sending…' : 'Send inquiry'}</button>
    <p role="status">{status}</p>
  </form>
}

function App() {
  const [project, setProject] = useState(null)
  const dialog = useRef(null)

  useEffect(() => {
    if (project && !dialog.current.open) dialog.current.showModal()
  }, [project])

  return <>
    <header className="container top">
      <a className="brand" href="#top">avenro<span>.</span></a>
      <nav aria-label="Main navigation">
        <a href="#work">Work</a><a href="#about">About</a><a href="#contact">Contact</a>
      </nav>
    </header>
    <main id="top" className="container">
      <section className="hero" aria-labelledby="intro">
        <div className="hero-copy">
          <p className="eyebrow">AVENRO STUDIO</p>
          <h1 id="intro">Brand identity<br />with character.</h1>
          <p>Independent creative studio by Jenu Patel. Logos, monograms, and visuals for businesses building their identity.</p>
          <a className="button" href="#work">Explore the work <span aria-hidden="true">↓</span></a>
        </div>
        <figure><img src="/founder.webp" alt="Jenu Patel sketching a logo concept at a studio desk" width="1536" height="1024" fetchPriority="high" /><figcaption>Jenu Patel · Founder & designer</figcaption></figure>
      </section>
      <section id="work">
        <h2>Selected work</h2>
        <div className="projects">{projects.map(item => <article key={item.name}>
          <button className="project" onClick={() => setProject(item)}>
            <img src={`/work/${item.images[0]}.webp`} alt="" width="650" height="650" loading="lazy" />
            <div className="card-copy"><div><h3>{item.name}</h3><p>{item.category}</p></div><span aria-hidden="true">↗</span></div>
          </button>
        </article>)}</div>
      </section>
      <section id="about" className="split">
        <h2>Meet Jenu.</h2>
        <div><p>I’m Jenu Patel, the designer behind Avenro Studio. I work with businesses on logos, monograms, and the visuals that bring their identity to life.</p>
        <ul className="services"><li>Logo design</li><li>Brand identity</li><li>Social graphics</li></ul>
        <a href={founder}>Find Jenu on Instagram ↗</a></div>
      </section>
      <section id="contact" className="split contact">
        <div><h2>Let’s talk about<br />your project.</h2>
          <p>Share your business name, what you need, and your timeline.</p>
          <div className="contact-links"><a className="button" href={whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp ↗</a><a href={`mailto:${email}`}>{email}</a></div>
        </div>
        <ContactForm />
      </section>
    </main>
    <footer className="container footer">
      <div className="footer-left"><span>Avenro Studio</span><a href="#top">Back to top ↑</a></div>
      <span className="footer-credit">
        Crafted by{' '}
        <a className="credit-link" href="https://www.instagram.com/axtreva.tech/" target="_blank" rel="noopener noreferrer">
          <span className="credit-name">AXTREVA</span>
          <svg className="credit-arrow" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M7 17L17 7" />
            <path d="M7 7h10v10" />
          </svg>
        </a>
      </span>
    </footer>
    <dialog ref={dialog} onClose={() => setProject(null)} onClick={event => { if (event.target === dialog.current) dialog.current.close() }} aria-labelledby="project-title">
      {project && <div className="dialog-body">
        <div className="dialog-top"><h2 id="project-title">{project.name}</h2><button type="button" onClick={() => dialog.current.close()}>Close</button></div>
        <p>{project.description}</p>
        <div className="gallery">{project.images.map((image, index) => <img key={image} src={`/work/${image}.webp`} alt={`${project.name} logo artwork, version ${index + 1}`} />)}</div>
      </div>}
    </dialog>
  </>
}

createRoot(document.getElementById('root')).render(<App />)
