import http from "http";

const server = http.createServer((req, res) => {

    res.write("Welcome to Node.js!");

    res.end();

});

server.listen(3000, () => {

    console.log("Server running on port 3000");

});