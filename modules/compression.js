import fs from 'fs';
import zlib from 'zlib';
const gzip = zlib.createGzip(); // zip
const gunzip = zlib.createGunzip(); //unzip

//we are going to compress bigdata.txt;

const readFile = fs.createReadStream("bigdata.txt");
const writeFile = fs.createWriteStream('bigdata.txt.gz');

//pipe both input and output files
readFile.pipe(gzip).pipe(writeFile); // readFile pipe -> gzip, gszip pipe -> writefile

console.log("File compression succesful")

const readStream = fs.createReadStream("bigdata.txt.gz");
const writeStream = fs.createWriteStream("uncompressed.txt");

readStream.pipe(gunzip).pipe(writeStream);

console.log("File uncompressed successfully");



