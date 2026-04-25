let user_score = 0;
let comp_score = 0;
const users=document.getElementById("user-score");
const comps=document.getElementById("computer-score");
const msg=document.getElementById("msg");
const choices = document.querySelectorAll(".choice");

// user win
const showwinner = (userwin,userchoice,computer_choice) => {
    if (userwin) {
        user_score++;
        msg.innerText=`You won! ${userchoice} beats aganist ${computer_choice}`;
        msg.style.backgroundColor="green";
        users.innerText = user_score;
    }
    else {
        comp_score++;
        msg.innerText=`You lose. ${userchoice} lost aganist ${computer_choice}`;
        msg.style.backgroundColor="red";
        comps.innerText= comp_score;
    }
}
//computer choice
const genChoice =  () => {
    const options=["rock","paper","scissors"];
    const computer_choice=options[Math.floor(3*Math.random())];
    console.log("Computer choice = ",computer_choice)
    return computer_choice;
    
}

//user choice
const playGame = (userchoice) => {
    console.log("user choice = ",userchoice);
    const computer_choice = genChoice();

    if (userchoice===computer_choice){
    drawGame();
    }
    else {
        let userwin = true;
        if (userchoice === "rock") {
            userwin = computer_choice === "paper" ? false : true;
        }
        else if (userchoice === "paper") {
            userwin = computer_choice === "scissors" ? false : true;
        }
        else {
            userwin = computer_choice === "rock" ? false : true ;
        }
        showwinner(userwin,userchoice,computer_choice);
    }
    
};
//for draw game
const drawGame = () => {
   msg.innerText="Game Draw. Try again"
   msg.style.backgroundColor="#081b31";
}

choices.forEach((choice)=>{
    console.log(choice);
    choice.addEventListener("click",() =>{
        const userchoice = choice.getAttribute("id");
        playGame(userchoice);
    });
});
//reset score
function reset (){
    user_score = 0;
    comp_score = 0;
    users.innerText = "0";
    comps.innerText = "0";
    msg.innerText = "Strat your move";
    msg.style.backgroundColor="#081b31";
};