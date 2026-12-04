import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { TpcProvider } from './providers/tpc.js';
import { NandanProvider } from './providers/nandan.js';
import { ProviderNotConfiguredError } from './providers/base.js';

const app = express();
const port = Number(process.env.PORT || 4000);
app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173' }));
app.use(express.json({ limit: '20kb' }));
app.use('/api', rateLimit({ windowMs: 60_000, limit: 60, standardHeaders: true, legacyHeaders: false }));
const providers = { TPC: new TpcProvider(), NANDAN: new NandanProvider() };
const clean = value => typeof value === 'string' ? value.trim() : '';

app.get('/api/health', (_req,res)=>res.json({ok:true,service:'CourierHub API'}));
app.post('/api/track', async (req,res)=>{
  const courier = clean(req.body?.courier).toUpperCase();
  const consignment = clean(req.body?.consignment).replace(/\s+/g,'').toUpperCase();
  if (!providers[courier]) return res.status(400).json({error:'Choose a supported courier.'});
  if (!/^[A-Z0-9]{5,40}$/.test(consignment)) return res.status(400).json({error:'Enter a valid consignment number (5–40 letters or digits).'});
  try { const data = await providers[courier].track(consignment); return res.json({courier,consignment,data}); }
  catch(error) {
    if (error instanceof ProviderNotConfiguredError) return res.status(501).json({status:'integration_pending',message:'Live tracking is not connected yet.',details:error.message,officialUrl:providers[courier].officialUrl});
    console.error('Tracking provider error:', error.message); return res.status(502).json({error:'Courier tracking provider is temporarily unavailable.'});
  }
});
app.post('/api/serviceability', async (req,res)=>{
  const pickupPincode=clean(req.body?.pickupPincode), deliveryPincode=clean(req.body?.deliveryPincode);
  if (!/^\d{6}$/.test(pickupPincode)||!/^\d{6}$/.test(deliveryPincode)) return res.status(400).json({error:'Both pickup and delivery pincodes must be 6 digits.'});
  const results = await Promise.all(Object.entries(providers).map(async ([id,p])=>{
    try { return {courier:id,available:true,result:await p.checkServiceability(pickupPincode,deliveryPincode)}; }
    catch(e) { return {courier:id,available:null,status:'integration_pending',message:e.message,officialUrl:p.officialUrl}; }
  }));
  return res.status(200).json({pickupPincode,deliveryPincode,message:'Pincode checks are not live until each courier enables its official serviceability API.',results});
});
app.listen(port,()=>console.log(`CourierHub API listening on http://localhost:${port}`));
