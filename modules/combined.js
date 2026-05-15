import fs from 'fs';

async function main(){
    try{
        const userData = {
            name: "Aryaneel",
            surname: "Shivam",
            age: 20,
            course: "Btech CSE"
        }

        const writeFile = await fs.writeFileSync("userdetail.json", JSON.stringify(userData));
        const readFile = await fs.readFileSync("userdetail.json", 'utf-8');


        const parsed = JSON.parse(readFile);
        console.log(parsed);
    } catch(err){
        console.log(err);
    }
}

main();