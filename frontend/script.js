let userScore=0;
let computerScore=0;
const choices=document.querySelectorAll('.choice');
const msg=document.querySelector('#msg');
const uscore=document.querySelector('#user-score');
const cscore=document.querySelector('#computer-score');

const generateComputerChoice=()=>{

    const options=['rock', 'paper', 'scissors'];
    const computerChoice=options[Math.floor(Math.random()*3)];
  return computerChoice;
}

const drawGame=()=>{
  msg.innerText="game was Draw.Play again!";
  msg.style.backgroundColor="gray";
}
const playGame=(userChoice)=>{
const computerChoice=generateComputerChoice();
if(userChoice===computerChoice)
{
    drawGame();
}
else 
{
    let userWin=true;
    if(userChoice==="rock" && computerChoice==="paper")
    {
        userWin=false;
    }
    else if(userChoice==="paper" && computerChoice==="scissors")
    {
        userWin=false;
    }
    else if(userChoice==="scissors" && computerChoice==="rock")
    {
        userWin=false;
    }
    if(userWin)
    {
        
        uscore.innerText=parseInt(uscore.innerText)+1;

       
    msg.innerText=`You Win! Yours ${userChoice} beats ${computerChoice}`;
    msg.style.backgroundColor="green";

       
    }
    else
    {
        computerScore++;
        cscore.innerText=computerScore;
        msg.innerText=`You Lose! ${computerChoice} beats Yours ${userChoice}`;
        msg.style.backgroundColor="red";
        
    }


}





}
choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const userChoice=choice.getAttribute("id");
        playGame(userChoice);

    })
})