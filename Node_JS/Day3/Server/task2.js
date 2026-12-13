import fs from "fs";
import path from "path";
import os from "os";

export function getDetails() {

    fs.writeFileSync("sample.txt", "Welcome to Node.js");

    const data = fs.readFileSync("sample.txt", "utf-8");

    const filePath = path.join("folder", "sample.txt");

    const platform = os.platform();
    const hostname = os.hostname();

    console.log("FS Details:", data);
    console.log("Path Details:", filePath);
    console.log("OS Platform:", platform);
    console.log("System Name:", hostname);
}