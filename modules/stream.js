import fs from 'fs';


//to read big data files
const readStream = fs.createReadStream('bigdata.txt', 'utf-8');

//to write to big data files
const writeStream = fs.createWriteStream('copy.txt');


//to copy from bigdata.txt to copy.txt, first read all data available on bigdata by a loop
readStream.on("data", (chunk)=>{
    writeStream.write(chunk);
});

readStream.on("end", ()=>{
    console.log("Data writing finished");
})

