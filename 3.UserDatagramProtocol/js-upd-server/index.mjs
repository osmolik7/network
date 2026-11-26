import dgram from 'dgram';

const socket = dgram.createSocket('udp4');

socket.bind(5500, "127.0.0.1");
socket.on("message", (msg, rinfo) => {
    console.log(`server got: ${msg} from ${rinfo.address}:${rinfo.port}`);
});

// Para probar desde VSC voy a run y luego start debugging.
// Desde la terminal con ncat - u 127.0.0.1 5500 puedo enviar mensajes que se ven en el server.