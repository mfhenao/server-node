const http = require("http");
const math = require("./math")
const fs = require("fs");

const server = http.createServer((req, res)=>{

    res.writeHead(200,{"content-type":"text/plain"});
    res.end("hello, El resultado de la suma es "+ math.add(5,3));
});

server.listen(3000,()=>{

    console.log("server runing at http://localhost:3000");
});