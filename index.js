const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

let chats = [];

app.get('/', (req,res)=>{
  res.json({ pesan: "API RIFZZ JALAN" });
});

app.get('/api/tools/qr', (req,res)=>{
  let teks = req.query.teks || "rifzz";
  res.json({ qr: "https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=" + teks });
});

app.post('/api/chat', (req,res)=>{
  chats.push({ nama: req.body.nama, pesan: req.body.pesan });
  res.json({ sukses: true });
});

app.get('/api/chat', (req,res)=>{
  res.json(chats);
});

app.listen(3000, ()=> console.log('API JALAN DI PORT 3000'));
