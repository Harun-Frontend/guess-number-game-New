let submit=document.getElementById("submit");
let start=document.getElementById("start");
let attempt=document.getElementById("attempt");
let playagain=document.getElementById("playagain");
console.log(playagain);




let computerNumber = Math.floor(Math.random()*100+1);
let setAttempts=10;
attempt.textContent="Attempts left:" +setAttempts;
console.log(setAttempts);


submit.addEventListener("click", ()=>{

    if(setAttempts >0){

    let userNumber=Number(document.getElementById("guessinput").value);
play(userNumber,computerNumber);
 setAttempts--;

attempt.textContent="Attempt left:"+setAttempts;



if(setAttempts === 0){
    showMessage("Game Over ! No attempts left","blue");
    submit.disabled =true;
    playagain.style.display="block";
}

    }
})


function showMessage (msg,bgColor,textColor="white"){

    setTimeout (()=>{
 start.textContent=msg;
    start.style.backgroundColor=bgColor;
    start.style.opacity=1;
      },100)

}

const play=(userNumber,computerNumber) =>{
    

if(userNumber=== computerNumber){
    showMessage("Congratulations ! You Guess right Number", "green");
    submit.disabled=true;
    playagain.style.display="block";
}
else if(userNumber< computerNumber){
    showMessage("Too low ! Try a High","pink");
}

else{
    showMessage("Too high ! Try a low ","red");
}


}

playagain.addEventListener("click",()=>{
    computerNumber=Math.floor(Math.random() *100+1);
    setAttempts=10;
    attempt.textContent="Attempts left:" +setAttempts;
    submit.disabled=false;
    document.getElementById("guessinput").value= "";
    showMessage("Start Guessing...","#ffb74d");
    playagain.style.display="none";
})