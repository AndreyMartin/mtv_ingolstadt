const express = require('express');
const path = require('path');
const compression = require('compression');
const helmet = require('helmet');
const morgan = require('morgan');
const fs = require('fs');

const app = express();
app.use(helmet({contentSecurityPolicy:{directives:{defaultSrc:["'self'"],scriptSrc:["'self'"],styleSrc:["'self'","https://fonts.googleapis.com","'unsafe-inline'"],fontSrc:["'self'","https://fonts.gstatic.com","data:"],imgSrc:["'self'","data:"],mediaSrc:["'self'"],objectSrc:["'none'"],upgradeInsecureRequests:[]}}}));
app.use(compression()); app.use(morgan('tiny'));
app.use(express.urlencoded({extended:true})); app.use(express.json());
app.set('view engine','ejs'); app.set('views', path.join(__dirname,'views'));
app.use(express.static(path.join(__dirname,'public')));

const DB = {
  site: JSON.parse(fs.readFileSync(path.join(__dirname,'data/site.json'),'utf8')),
  principles: JSON.parse(fs.readFileSync(path.join(__dirname,'data/principles.json'),'utf8'))
};

function getPrinciple(id){ return DB.principles.find(p=>String(p.id)===String(id)); }
function filterPrinciples({phase,age}){
  return DB.principles.filter(p=>{
    const okPhase = !phase||phase==='all'||p.phase===phase;
    const okAge = !age||age==='all'||(p.ages&&p.ages.includes(age));
    return okPhase && okAge;
  });
}

app.get('/',(req,res)=> res.render('home',{site:DB.site, principles:DB.principles.slice(0,3)}));
app.get('/was-sind-spielprinzipien',(req,res)=> res.render('about',{site:DB.site}));
app.get('/explorer',(req,res)=>{
  const phase = req.query.phase||'all';
  const age = (req.query.age||'all').toUpperCase();
  res.render('explorer',{site:DB.site, list:filterPrinciples({phase,age}), phase, age});
});
app.get('/principle/:id',(req,res)=>{
  const p = getPrinciple(req.params.id);
  if(!p) return res.status(404).render('404',{site:DB.site});
  res.render('principles/detail',{site:DB.site, p});
});
app.get('/drills',(req,res)=>{
  const age = (req.query.age||'all').toUpperCase();
  const pid = req.query.principle||'all';
  let results = [];
  DB.principles.forEach(pr=>{
    if(pid!=='all' && String(pr.id)!==String(pid)) return;
    Object.keys(pr.ages_detail||{}).forEach(a=>{
      if(age!=='all' && a!==age) return;
      (pr.ages_detail[a].spielformen||[]).forEach(sf=> results.push({principleId:pr.id, principleTitle:pr.title, age:a, ...sf}));
    });
  });
  res.render('drills',{site:DB.site, results, age, pid, principles:DB.principles});
});
app.get('/downloads',(req,res)=> res.render('downloads',{site:DB.site}));
app.get('/trainingszeiten',(req,res)=> res.render('trainingszeiten',{site:DB.site}));

const forumPath = path.join(__dirname,'data/forum.json');
if(!fs.existsSync(forumPath)) fs.writeFileSync(forumPath, JSON.stringify({messages:[]},null,2));
app.get('/trainerbereich',(req,res)=>{
  const forum = JSON.parse(fs.readFileSync(forumPath,'utf8'));
  res.render('forum',{site:DB.site, messages:forum.messages.slice(-50)});
});
app.post('/api/forum',(req,res)=>{
  const {name,text}=req.body||{};
  if(!name||!text) return res.status(400).json({ok:false,error:'Name und Nachricht erforderlich.'});
  const forum = JSON.parse(fs.readFileSync(forumPath,'utf8'));
  forum.messages.push({name:String(name).slice(0,60), text:String(text).slice(0,1200), ts:new Date().toISOString()});
  fs.writeFileSync(forumPath, JSON.stringify(forum,null,2));
  res.json({ok:true});
});

const msgPath = path.join(__dirname,'data/messages.json');
if(!fs.existsSync(msgPath)) fs.writeFileSync(msgPath, JSON.stringify({messages:[]},null,2));
app.get('/kontakt',(req,res)=> res.render('contact',{site:DB.site, ok:req.query.ok==='1'}));
app.post('/kontakt',(req,res)=>{
  const {name,email,subject,message}=req.body||{};
  const errors=[]; if(!name)errors.push('Name'); if(!email)errors.push('E-Mail'); if(!message)errors.push('Nachricht');
  if(errors.length) return res.status(400).render('contact',{site:DB.site, ok:false, error:'Bitte ausfüllen: '+errors.join(', ')});
  const store = JSON.parse(fs.readFileSync(msgPath,'utf8'));
  store.messages.push({name,email,subject,message,ts:new Date().toISOString()});
  fs.writeFileSync(msgPath, JSON.stringify(store,null,2));
  res.redirect('/kontakt?ok=1');
});

app.use((req,res)=> res.status(404).render('404',{site:DB.site}));
const PORT = process.env.PORT||3000;
app.listen(PORT, ()=> console.log('▶ Server läuft: http://localhost:'+PORT));