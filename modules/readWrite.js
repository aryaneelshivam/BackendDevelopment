import fs from 'fs';


const content = "Hello my name is aryaneel shivam";

//to write content in files
fs.writeFileSync('sample.txt', content)

//to read file contents
const data = fs.readFileSync('sample.txt', 'utf-8');  //filename and encoding
console.log(data);

//append content to file
const append_data = "And i am a btech cse student"
fs.appendFileSync('sample.txt', append_data);






