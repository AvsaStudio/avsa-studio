import { Router } from 'express';
import { db } from '../db/client.js';
import { requireAdmin } from '../middleware/auth.js';

const columns = {
  services: ['name','description','duration_minutes','price_cents','active'],
  locations: ['name','address','city','description','active'],
  availability: ['available_date','start_time','end_time','is_available'],
  gallery: ['title','image_url','category','alt_text','sort_order','published'],
  reviews: ['client_name','quote','rating','published'],
  contacts: ['name','email','message','status'],
};
const publicRead = new Set(['services','locations','availability','gallery','reviews']);

function fieldsFor(resource, body) {
  return columns[resource].filter(key => Object.hasOwn(body, key));
}

export default function resourceRouter(resource) {
  if (!columns[resource]) throw new Error('Invalid resource');
  const router = Router();
  const readGuard = publicRead.has(resource) ? [] : [requireAdmin];
  const createGuard = resource === 'contacts' ? [] : [requireAdmin];

  router.get('/', ...readGuard, async (_req,res,next)=>{try{res.json((await db.query(`SELECT * FROM ${resource} ORDER BY id`)).rows)}catch(e){next(e)}});
  router.get('/:id', ...readGuard, async(req,res,next)=>{try{const {rows}=await db.query(`SELECT * FROM ${resource} WHERE id=$1`,[req.params.id]);rows[0]?res.json(rows[0]):res.status(404).json({error:'Not found'})}catch(e){next(e)}});
  router.post('/', ...createGuard, async(req,res,next)=>{try{
    const fields=fieldsFor(resource,req.body); if(!fields.length)return res.status(400).json({error:'No valid fields supplied.'});
    const values=fields.map(key=>req.body[key]); const params=fields.map((_,i)=>`$${i+1}`).join(',');
    const {rows}=await db.query(`INSERT INTO ${resource} (${fields.join(',')}) VALUES (${params}) RETURNING *`,values);
    res.status(201).json(rows[0]);
  }catch(e){next(e)}});
  router.put('/:id', requireAdmin, async(req,res,next)=>{try{
    const fields=fieldsFor(resource,req.body); if(!fields.length)return res.status(400).json({error:'No valid fields supplied.'});
    const values=fields.map(key=>req.body[key]); const set=fields.map((key,i)=>`${key}=$${i+1}`).join(',');
    const {rows}=await db.query(`UPDATE ${resource} SET ${set} WHERE id=$${fields.length+1} RETURNING *`,[...values,req.params.id]);
    rows[0]?res.json(rows[0]):res.status(404).json({error:'Not found'});
  }catch(e){next(e)}});
  router.delete('/:id', requireAdmin, async(req,res,next)=>{try{const result=await db.query(`DELETE FROM ${resource} WHERE id=$1`,[req.params.id]);result.rowCount?res.status(204).end():res.status(404).json({error:'Not found'})}catch(e){next(e)}});
  return router;
}
