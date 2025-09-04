const express = require('express');
const path = require('path');
const app = express();
const http = require('http').createServer(app);
const io = require('socket.io')(http);

const PORT = 8080;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, '/public'))); 

let messages = [];

// Configuracion de Socket.IO
io.on('connection', (socket) => {
    socket.emit("messageList", messages);
    console.log("Nuevo cliente se ha conectado");
    
    socket.on("newMessage", (message)=>{
        messages.push(message);
        io.emit("newMessage", {
            socketId: socket.id,
            message: message
        });
    })
});

http.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});