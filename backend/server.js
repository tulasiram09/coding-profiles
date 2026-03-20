const http = require('http');

const host = 'localhost';
const port = 4000;

const server = http.createServer((req,res)=>{
    res.statusCode = 200;
    res.end("Server started");
})

server.listen(port,host,()=>{
    console.log(`server is listening at port number ${host}:${port}`)
})