import { Router } from 'express';
import { db } from '../db/client.js';
import { requireAdmin } from '../middleware/auth.js';
const router = Router();
const statuses = new Set(['inquiry','confirmed','completed','cancelled']);
router.get('/', requireAdmin, async (_req,res,next)=>{try{const {rows}=await db.query('SELECT * FROM bookings ORDER BY booking_date, booking_time');res.json(rows)}catch(e){next(e)}});
router.post('/', async (req,res,next)=>{
  let client;
  try {
    client = await db.connect();
    const {name,email,service,date,time,location,notes}=req.body;
    if(!name||!email||!service||!date||!time) return res.status(400).json({error:'Name, email, service, date and time are required.'});
    if (Number.isNaN(Date.parse(`${date}T${time}`)) || new Date(`${date}T${time}`) < new Date()) return res.status(400).json({error:'Please choose a future date and time.'});
    await client.query('BEGIN');
    await client.query('SELECT pg_advisory_xact_lock(hashtext($1))', [`${date}|${time}|${location || ''}`]);
    const conflict = await client.query(
      `SELECT 1 FROM bookings
       WHERE booking_date=$1 AND booking_time=$2 AND COALESCE(location,'')=COALESCE($3,'')
       AND status IN ('inquiry','confirmed') FOR UPDATE`,
      [date,time,location]
    );
    if (conflict.rowCount) { await client.query('ROLLBACK'); return res.status(409).json({error:'That time is already requested. Please choose another.'}); }
    const availability = await client.query(
      `SELECT is_available FROM availability
       WHERE available_date=$1 AND start_time=$2`, [date,time]
    );
    if (availability.rows[0] && !availability.rows[0].is_available) { await client.query('ROLLBACK'); return res.status(409).json({error:'That time is unavailable.'}); }
    const {rows}=await client.query(
      'INSERT INTO bookings (client_name,client_email,service,booking_date,booking_time,location,notes) VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING *',
      [name.trim(),email.trim().toLowerCase(),service,date,time,location,notes?.trim()]
    );
    await client.query('COMMIT'); res.status(201).json(rows[0]);
  } catch(e) { if(client) await client.query('ROLLBACK'); next(e); } finally { client?.release(); }
});
router.put('/:id', requireAdmin, async (req,res,next)=>{try{const {status}=req.body;if(!statuses.has(status))return res.status(400).json({error:'Invalid booking status.'});const {rows}=await db.query('UPDATE bookings SET status=$1, updated_at=NOW() WHERE id=$2 RETURNING *',[status,req.params.id]);if(!rows[0])return res.status(404).json({error:'Booking not found'});res.json(rows[0])}catch(e){next(e)}});
router.delete('/:id', requireAdmin, async (req,res,next)=>{try{const result=await db.query('DELETE FROM bookings WHERE id=$1',[req.params.id]);if(!result.rowCount)return res.status(404).json({error:'Booking not found'});res.status(204).end()}catch(e){next(e)}});
export default router;
