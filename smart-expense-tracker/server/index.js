import express from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import Database from 'better-sqlite3';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import path from 'path';

dotenv.config();
const app = express();
app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json({ limit: '1mb' }));
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const db = new Database(path.join(__dirname, 'expenses.db'));
db.pragma('journal_mode = WAL');
db.exec(`
CREATE TABLE IF NOT EXISTS users(id INTEGER PRIMARY KEY AUTOINCREMENT,email TEXT UNIQUE NOT NULL,password TEXT NOT NULL,name TEXT);
CREATE TABLE IF NOT EXISTS transactions(id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL,description TEXT NOT NULL,amount REAL NOT NULL,type TEXT NOT NULL CHECK(type IN ('expense','income')),category TEXT NOT NULL,date TEXT NOT NULL,created_at TEXT DEFAULT CURRENT_TIMESTAMP,FOREIGN KEY(user_id) REFERENCES users(id));
CREATE TABLE IF NOT EXISTS budgets(id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL,category TEXT NOT NULL,amount REAL NOT NULL,month TEXT NOT NULL,UNIQUE(user_id,category,month),FOREIGN KEY(user_id) REFERENCES users(id));
`);
const secret = process.env.JWT_SECRET || 'local-dev-secret-change-before-deploy';
function auth(req,res,next){const token=(req.headers.authorization||'').replace(/^Bearer\s+/,'');try{if(!token) throw new Error();req.user=jwt.verify(token,secret);next();}catch{return res.status(401).json({error:'Please sign in again.'});}}
app.get('/api/health',(req,res)=>res.json({status:'ok',service:'Smart Expense Tracker API'}));
app.post('/api/auth/register',async(req,res)=>{try{const {name,email,password}=req.body||{};if(!email||!/^\S+@\S+\.\S+$/.test(email)||!password||password.length<6)return res.status(400).json({error:'Enter a valid email and password (minimum 6 characters).'});const hash=await bcrypt.hash(password,10);const result=db.prepare('INSERT INTO users(email,password,name) VALUES(?,?,?)').run(email.toLowerCase(),hash,name||'');const user={id:Number(result.lastInsertRowid),email:email.toLowerCase(),name:name||''};const token=jwt.sign(user,secret,{expiresIn:'7d'});res.status(201).json({token,user});}catch(e){res.status(409).json({error:e.code==='SQLITE_CONSTRAINT_UNIQUE'?'An account with this email already exists.':'Could not create account.'});}});
app.post('/api/auth/login',async(req,res)=>{const {email,password}=req.body||{};const user=db.prepare('SELECT * FROM users WHERE email=?').get((email||'').toLowerCase());if(!user||!(await bcrypt.compare(password||'',user.password)))return res.status(401).json({error:'Incorrect email or password.'});const safe={id:user.id,email:user.email,name:user.name};res.json({token:jwt.sign(safe,secret,{expiresIn:'7d'}),user:safe});});
app.get('/api/transactions',auth,(req,res)=>{const rows=db.prepare('SELECT * FROM transactions WHERE user_id=? ORDER BY date DESC,id DESC').all(req.user.id);res.json(rows);});
app.post('/api/transactions',auth,(req,res)=>{const {description,amount,type,category,date}=req.body||{};if(!description||!Number.isFinite(Number(amount))||Number(amount)<=0||!['expense','income'].includes(type)||!category||!date)return res.status(400).json({error:'Please complete all transaction fields with a valid positive amount.'});const info=db.prepare('INSERT INTO transactions(user_id,description,amount,type,category,date) VALUES(?,?,?,?,?,?)').run(req.user.id,description.trim(),Number(amount),type,category,date);res.status(201).json(db.prepare('SELECT * FROM transactions WHERE id=?').get(info.lastInsertRowid));});
app.delete('/api/transactions/:id',auth,(req,res)=>{const result=db.prepare('DELETE FROM transactions WHERE id=? AND user_id=?').run(req.params.id,req.user.id);if(!result.changes)return res.status(404).json({error:'Transaction not found.'});res.json({success:true});});
app.get('/api/budgets',auth,(req,res)=>res.json(db.prepare('SELECT * FROM budgets WHERE user_id=? ORDER BY month DESC,category').all(req.user.id)));
app.post('/api/budgets',auth,(req,res)=>{const {category,amount,month}=req.body||{};if(!category||!Number.isFinite(Number(amount))||Number(amount)<=0||!/^\d{4}-\d{2}$/.test(month||''))return res.status(400).json({error:'Enter category, positive amount and month (YYYY-MM).'});db.prepare('INSERT INTO budgets(user_id,category,amount,month) VALUES(?,?,?,?) ON CONFLICT(user_id,category,month) DO UPDATE SET amount=excluded.amount').run(req.user.id,category,Number(amount),month);res.json({success:true});});
app.get('/api/reports/summary',auth,(req,res)=>{const month=(req.query.month||new Date().toISOString().slice(0,7));const rows=db.prepare("SELECT type,SUM(amount) total FROM transactions WHERE user_id=? AND substr(date,1,7)=? GROUP BY type").all(req.user.id,month);const income=rows.find(x=>x.type==='income')?.total||0;const expense=rows.find(x=>x.type==='expense')?.total||0;const categories=db.prepare("SELECT category,SUM(amount) total FROM transactions WHERE user_id=? AND type='expense' AND substr(date,1,7)=? GROUP BY category ORDER BY total DESC").all(req.user.id,month);res.json({income,expense,balance:income-expense,categories,month});});
app.post('/api/import/csv',auth,(req,res)=>{const {csv}=req.body||{};if(typeof csv!=='string'||csv.length>1_000_000)return res.status(400).json({error:'Provide a CSV text file under 1 MB.'});const lines=csv.trim().split(/\r?\n/);if(lines.length<2)return res.status(400).json({error:'CSV needs a header and at least one data row.'});let imported=0;for(const line of lines.slice(1)){const cols=line.split(',').map(s=>s.trim().replace(/^"|"$/g,''));const [date,description,amount,type='expense',category='Other']=cols;if(!date||!description||!Number.isFinite(Number(amount))||Number(amount)<=0||!['expense','income'].includes(type.toLowerCase()))continue;db.prepare('INSERT INTO transactions(user_id,description,amount,type,category,date) VALUES(?,?,?,?,?,?)').run(req.user.id,description,Number(amount),type.toLowerCase(),category,date);imported++;}res.json({imported});});
const port=process.env.PORT||3001;app.listen(port,()=>console.log(`API running at http://localhost:${port}`));
