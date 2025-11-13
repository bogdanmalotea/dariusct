const ws = new WebSocket(`ws://${location.host}`);
ws.onopen = ()=> console.log('WS open (control)');

document.getElementById('send').onclick = ()=>{
  const text = document.getElementById('msg').value.trim();
  const duration = parseInt(document.getElementById('dur').value) || 10000;
  if(!text) return alert('Scrie mesaj');
  ws.send(JSON.stringify({ type:'broadcast', text, duration }));
  document.getElementById('msg').value='';
};

document.getElementById('test').onclick = ()=>{
  ws.send(JSON.stringify({ type:'broadcast', text:'Test: Auto CT01WBM este gata!', duration:7000 }));
};
