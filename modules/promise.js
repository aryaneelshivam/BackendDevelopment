function fetchData(){
    return new Promise((resolve, reject)=>{
        const success = true;

        setTimeout(()=>{
            if(success){
                resolve("data fetched successfully");
            } else{
                reject("data fetch unsuccessful");
            }
        }, 2000);
    });
}


//if fetchdata() successfuly while calling then ->
fetchData().then((result) => {
    console.log(result);
}).catch((error)=>{
    console.log(error);
});


