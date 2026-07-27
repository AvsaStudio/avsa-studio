import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Booking from './pages/Booking';
import InfoPage from './pages/InfoPage';
import Admin from './pages/Admin';

const routeNames = {
  '/': 'Home', '/services': 'Services', '/portfolio': 'Portfolio',
  '/studio': 'Studio', '/about': 'About', '/pricing': 'Pricing',
  '/locations': 'Locations', '/reviews': 'Reviews', '/contact': 'Contact',
  '/booking': 'Booking', '/admin': 'Admin'
};

export default function App() {
  const [path,setPath]=useState(window.location.pathname);
  const [open,setOpen]=useState(false);
  const page = routeNames[path] || 'NotFound';

  useEffect(() => {
    const onPopState = () => { setPath(window.location.pathname); setOpen(false); window.scrollTo(0,0); };
    window.addEventListener('popstate',onPopState);
    return () => window.removeEventListener('popstate',onPopState);
  },[]);

  const setPage = value => {
    const next = Object.keys(routeNames).find(key => routeNames[key] === value) || '/';
    if(next !== path) window.history.pushState({},'',next);
    setPath(next); setOpen(false); window.scrollTo({top:0,behavior:'smooth'});
  };

  let content;
  if(page === 'Home') content=<Home setPage={setPage}/>;
  else if(page === 'Booking') content=<Booking/>;
  else if(page === 'Admin') content=<Admin/>;
  else content=<InfoPage page={page} setPage={setPage}/>;

  return <><Navbar page={page} setPage={setPage} open={open} setOpen={setOpen}/>{content}<Footer setPage={setPage}/></>;
}
