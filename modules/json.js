import fs from 'fs';


//basic js object
const student = {
    name: "Aryaneel Shivam",
    age: 20,
    course: "CSE"
}

//to convert js object to JSON
const jsondata = JSON.stringify(student);
console.log(jsondata)

//write json data to file
fs.writeFileSync('data.json', jsondata);

//read json data from file
const data = fs.readFileSync('data.json', 'utf-8');
console.log(data);

//parse json data
const parsedata = JSON.parse(data);
console.log(parsedata);



