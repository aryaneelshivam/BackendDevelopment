function fetchData(){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            resolve("data fetched");
        }, 3000)
    })
}

async function getData(){
    try{
        const data = await fetchData();
        console.log(result);
    } catch(error){
        console.log(error);
    }
}

getData();