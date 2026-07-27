import { useEffect, useState } from 'react';
import { bookings } from '../api/bookings';

export default function Admin() {
  const [items,setItems]=useState([]);
  const [error,setError]=useState('');
  const [token,setToken]=useState(sessionStorage.getItem('avsa_admin_token') || '');
  const [authenticated,setAuthenticated]=useState(Boolean(token));

  async function load() {
    try { setItems(await bookings.list()); setError(''); setAuthenticated(true); }
    catch (err) { setError(err.message); if (err.message.toLowerCase().includes('authorization')) setAuthenticated(false); }
  }
  useEffect(()=>{ if(authenticated) load(); },[authenticated]);

  function login(event) {
    event.preventDefault();
    sessionStorage.setItem('avsa_admin_token',token);
    setAuthenticated(true);
  }
  function logout() {
    sessionStorage.removeItem('avsa_admin_token');
    setAuthenticated(false); setItems([]); setToken('');
  }
  async function changeStatus(id,value){try{await bookings.update(id,{status:value});await load()}catch(err){setError(err.message)}}
  async function remove(id){if(!window.confirm('Delete this booking permanently?'))return;try{await bookings.remove(id);await load()}catch(err){setError(err.message)}}

  if(!authenticated) return <main className="admin"><div className="page-intro">
    <span className="eyebrow">Protected workspace</span><h1>Studio<br/><em>sign in.</em></h1>
    <form className="admin-login" onSubmit={login}><label>Admin access token<input required type="password" value={token} onChange={e=>setToken(e.target.value)}/></label><button className="primary">Continue <span>↗</span></button>{error&&<p className="form-status">{error}</p>}</form>
  </div></main>;

  return <main className="admin">
    <div className="page-intro"><span className="eyebrow">Private workspace</span><h1>Booking<br/><em>desk.</em></h1><button className="text-link" onClick={logout}>Sign out</button></div>
    {error&&<p className="notice">{error}</p>}
    <div className="booking-list">{!items.length&&!error?<p>No booking requests yet.</p>:items.map(x=><article key={x.id}><div><span className="eyebrow">{x.booking_date}</span><h3>{x.client_name}</h3><p>{x.service} · {x.client_email}</p></div><select aria-label={`Status for ${x.client_name}`} value={x.status} onChange={e=>changeStatus(x.id,e.target.value)}><option>inquiry</option><option>confirmed</option><option>completed</option><option>cancelled</option></select><button onClick={()=>remove(x.id)}>Delete</button></article>)}</div>
  </main>;
}
