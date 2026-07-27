import { useState } from 'react';
import { bookings } from '../api/bookings';

const initial = { name: '', email: '', service: 'Editorial portrait', date: '', time: '10:00', location: 'Avsa Studio — Brooklyn', notes: '' };

export default function BookingForm() {
  const [form, setForm] = useState(initial);
  const [status, setStatus] = useState('');
  const update = e => setForm({ ...form, [e.target.name]: e.target.value });
  async function submit(e) {
    e.preventDefault(); setStatus('Sending…');
    try { await bookings.create(form); setStatus('Your session request is in. We’ll reply within 24 hours.'); setForm(initial); }
    catch (error) { setStatus(error.message || 'We could not send your request. Please try again.'); }
  }
  return <form className="booking-form" onSubmit={submit}>
    <label>Your name<input required name="name" value={form.name} onChange={update} placeholder="Full name"/></label>
    <label>Email address<input required type="email" name="email" value={form.email} onChange={update} placeholder="you@example.com"/></label>
    <label>Session type<select name="service" value={form.service} onChange={update}><option>Editorial portrait</option><option>Brand story</option><option>Intimate event</option><option>Studio rental</option></select></label>
    <div className="form-row"><label>Preferred date<input required type="date" min={new Date().toISOString().slice(0,10)} name="date" value={form.date} onChange={update}/></label><label>Time<select name="time" value={form.time} onChange={update}><option>10:00</option><option>13:00</option><option>16:00</option></select></label></div>
    <label>Location<select name="location" value={form.location} onChange={update}><option>Avsa Studio — Brooklyn</option><option>On location — NYC</option><option>Destination / elsewhere</option></select></label>
    <label>Tell us about the vision<textarea name="notes" value={form.notes} onChange={update} placeholder="Mood, occasion, number of people…"/></label>
    <button className="primary" type="submit">Request the date <span>↗</span></button>
    {status && <p className="form-status">{status}</p>}
  </form>
}
