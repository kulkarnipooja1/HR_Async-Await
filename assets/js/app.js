var cl = console.log;

   function hrCall(){
      return promise = new Promise((resolve, reject) => {
        
       setTimeout(() => {
            let success = Math.random() > 0.1;
            if(success){
                resolve("Shortlisted for 1St Round !!!");
            }else{
                reject("Looking for Another Candidate !!!");
            }
         
       }, 600);
   })
}


   function firstRound(){
      return promise = new Promise((resolve, reject) => {
        
       setTimeout(() => {
            let success = Math.random() > 0.1;
            if(success){
                resolve("Shortlisted for 2nd Round !!!");
            }else{
                reject("Poor in Basics !!!");
            }
         
       }, 500);
   })
}

function secondRound(){
      return promise = new Promise((resolve, reject) => {
        
       setTimeout(() => {
            let success = Math.random() > 0.1;
            if(success){
                resolve("Shortlisted for Final Round !!!");
            }else{
                reject("Poor in Coding !!!");
            }
         
       }, 500);
   })
}


function finalRound(){
      return promise = new Promise((resolve, reject) => {
        
       setTimeout(() => {
            let success = Math.random() > 0.1;
            if(success){
                resolve("Candidate is Selected For Given Position !!!");
            }else{
                reject("Candidate is Not able to explain Project !!!");
            }
         
       }, 400);
   })
}

function snackBar(msg, icon){
    Swal.fire({
        title : msg,
        icon : icon,
        timer : 3000
    })
}

async function startHiringProcess(){
    try {
        let hrResult = await hrCall();
        snackBar(hrResult, "success");

        let firstRoundResult = await firstRound()
        snackBar(firstRoundResult, "success");

        let secondRoundResult = await secondRound();
        snackBar(secondRoundResult, "success")

        let finalRoundResult = await finalRound()
        snackBar(finalRoundResult, "success")

    }catch(err){
        snackBar(err, "error")
    }
}
startHiringProcess();

