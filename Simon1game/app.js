let btn = document.querySelector('.button');
let btns = document.querySelectorAll('.box');
let h2 = document.querySelectorAll("h2")[0];
let hScore = document.querySelectorAll("h2")[1];
let maxScore = 0;
hScore.innerText = `Highest Score ${maxScore}`;
btn.innerText = "Start Game";
let choice = ["Red", "Green", "Yellow", "Purple"];
let gameSeq = [];
let userSeq = [];
let level = 0;
displayLevel();
let started = false;

btn.addEventListener('click', docEvent);
function docEvent(){
    if(started == false) {
        started = true;
        console.log("Game Started Successfully");
        levelUp();
    }
    else{
        level = 0;
        userSeq = [];
        gameSeq = [];
        console.log("Game Restarted Successfully");
        levelUp();
    }
}

function flash(btn){
    
}
function levelUp(){
    if(started == false){
        console.log("Level up --> Return")
        return;
    }
    
    let indx = Math.floor(Math.random()*4);
    let selection = choice[indx];
    gameSeq.push(choice[indx]);
    flash(document.querySelector(`.${choice[indx]}`));
    console.log(choice[indx] + " is selected");
    if(gameSeq.length-1){
        level++
        displayLevel();
    }
    maxScore = updateHighScore();
    hScore.innerText = `Highest Score ${maxScore}`;
}

for(bt of btns){
    bt.addEventListener('click', function btnpress(){
        let ans = true;
        if(started == false) return ; 
        console.log(this);
        userSeq.push(this.classList[0]);
        touch(this);
        for(let i = 0 ; i<userSeq.length; i++){
            if(gameSeq[i] != userSeq[i]) ans = false;
        }
        if(ans == true){
            if(gameSeq.length == userSeq.length){
                userSeq = [];
                console.log("level Up");
                levelUp();
            }
            console.log("You are on the right track");
        }
        else{
            level = 0;
            displayLevel();
            btn.innerText = "Restart";
            console.log("Wrong Choice, kindly Restart the Game");}
    });
}

function updateHighScore(){
    return Math.max(maxScore, level);
}
function displayLevel(){
    h2.innerText = `Level ${level}`;
}
function flash(obj){
    obj.classList.add("flash");
    setTimeout(()=>obj.classList.remove("flash"), 250);
    // obj.classList.remove("flash");
}
function touch(obj){
    obj.classList.add("tou");
    setTimeout(()=>obj.classList.remove("tou"),250);
}
