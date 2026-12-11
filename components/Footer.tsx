import Link from 'next/link'

export default function Footer() {
  return (
    <div className="section">
      <div className="container">
        <div className="footer-wrap">
          <Link href="/" className="footer-item w-inline-block">
            <img
              src="/images/BacTransparent.png"
              loading="lazy"
              width={198}
              sizes="(max-width: 479px) 100vw, 198px"
              alt=""
              srcSet="/images/BacTransparent-p-500.png 500w, /images/BacTransparent-p-800.png 800w, /images/BacTransparent.png 912w"
              className="footerimg"
            />
          </Link>
          <div className="footer-item">
            <p className="footertitle">Navigation</p>
            <Link href="/" className="footerlink">Home</Link>
            <Link href="/events" className="footerlink">Events</Link>
            <Link href="/gallery" className="footerlink">Gallery</Link>
            <Link href="/contact" className="footerlink">Contact</Link>
          </div>
          <div className="footer-item">
            <p className="footertitle">Socials</p>
            <a href="https://www.facebook.com/CincyBacchus/" target="_blank" rel="noreferrer" className="footerlink">Facebook</a>
            <a href="https://www.instagram.com/cincybacchanalian" target="_blank" rel="noreferrer" className="footerlink btmmargin">Instagram</a>
            <p className="footertitle">Contact</p>
            <a href="mailto:ohiobacchanaliansociety@gmail.com" className="footerlink">ohiobacchanaliansociety@gmail.com</a>
            <Link href="/contact" className="footerlink">Contact Form</Link>
          </div>
        </div>
        <div className="footer-btm-wrap" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div className="footer-btm-text">
            © 2026 Bacchanlian Wine Society  |{' '}
            <a href="#" className="footer-btm-link">Terms of Service</a>
            {' '}|{' '}
            <a href="#" className="footer-btm-link">Privacy Policy</a>
          </div>
          <a
            href="https://www.fullwavedev.com"
            target="_blank"
            rel="noopener"
            aria-label="Built by Full Wave Development"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginTop: 16, fontSize: 13, lineHeight: 1, color: 'inherit', textDecoration: 'none', opacity: 0.82 }}
          >
            <span aria-hidden="true">Built by</span>
            <img src="/fullwave/fullwave-logo-color.svg" alt="" width={85} height={22} loading="lazy" style={{ display: 'block', height: 22, width: 'auto' }} />
          </a>
        </div>
      </div>
    </div>
  )
}
