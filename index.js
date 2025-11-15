let attempt = 0;
let randomNumber = Math.floor(Math.random()*100);
console.log(randomNumber);




let resultEl = document.getElementById("result");

function chechResult(){
    let inputEl = parseInt(document.getElementById("input").value);
    attempt ++;
    if(inputEl > randomNumber){
    resultEl.textContent = " its too high";
  
   
    }
    else if( inputEl< randomNumber){
        resultEl.textContent = " its too low";
        
    }
    else{
        resultEl.textContent = ` Hurray you won ${attempt}`;
          
    }
  
 document.getElementById("input").value ="";
}