import { Menu, X } from 'lucide-react';

export default function Navbar({ page, setPage, open, setOpen }) {
  const links = ['Home', 'Services', 'Portfolio', 'Studio', 'About'];
  return <header className="nav">
    <button className="wordmark" onClick={() => setPage('Home')}>Avsa Studio</button>
    <nav className={open ? 'navlinks open' : 'navlinks'}>
      {links.map(link => <button className={page === link ? 'active' : ''} onClick={() => { setPage(link); setOpen(false); }} key={link}>{link}</button>)}
    </nav>
    <div className="nav-actions">
      <button className="text-link" onClick={() => setPage('Booking')}>Book a session</button>
      <button className="menu" aria-label="Toggle menu" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
    </div>
  </header>;
}
