const express=require('express')
const{ WebSocketServer }=require('ws')

const app = express()
const httpServer = app.listen(8080)

const wss = new WebSocketServer({ server: httpServer });

wss.on('connection', function connection(ws) {
  ws.on('error', console.error);
    ws.userName=null
    
  ws.on('message', function message(data, isBinary) {
    const msg=data.toString()
    if(!ws.userName){
        ws.userName=msg
        ws.send(`hello ${ws.userName},you can chat now.`)
        return
    }

    const fullMsg=`${ws.userName}:${msg}`
    wss.clients.forEach(function each(client) {
      if (client.readyState === WebSocket.OPEN) {
        client.send(fullMsg);
      }
    });
  });

  ws.send('Hello! Message From Server!!');
});