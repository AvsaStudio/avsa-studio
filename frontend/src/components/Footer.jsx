export default function Footer({ setPage }) {
  return <footer>
    <div><span className="eyebrow">New York · Available worldwide</span><h2>Let’s make something<br/><em>worth keeping.</em></h2></div>
    <button className="circle-arrow" onClick={() => setPage('Booking')} aria-label="Book a session">↗</button>
    <div className="footer-bottom"><span>© 2026 Avsa Studio</span><span>Instagram · Pinterest</span><button onClick={() => setPage('Admin')}>Client portal</button></div>
  </footer>
}
