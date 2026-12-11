import http from "http";

const server = http.createServer((req, res) => {

    res.WriteHead(200, {"Content-Type": "text/plain"});

    res.write("Welcome to Node.js!");

    res.end();
});

server.listen(3000, ()=> {

    console.log("Server running at http://localhost:3000");
    
});