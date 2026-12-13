import os from "node:os";

console.log("Operating System:", os.platform());

console.log("Machine Name:", os.hostname());

console.log("Home Directory:", os.homedir());


const totalRAM = os.totalmem() / (1024 ** 3);


const freeRAM = os.freemem() / (1024 ** 3);

console.log("Total RAM:", totalRAM.toFixed(2), "GiB");

console.log("Free RAM:", freeRAM.toFixed(2), "GiB");