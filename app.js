let gameSeq=[];
let userSeq=[];
let  btns=["yellow","green","red","blue"];

let started=false;
let level=0;
let h2=document.querySelector("h2");

document.addEventListener("keypress",function(){
    if(started == false){
        console.log("game is started..");
        started=true;
        levelup();
    }
})

function btnflash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },500)
}

function userflash(btn) {
    btn.classList.add("userflash");
    setTimeout(function () {
        btn.classList.remove("userflash");
    }, 500)
}

function levelup(){
    level++;
    h2.innerText = `Level : ${level}`;
    userSeq=[];
    let rand=Math.floor(Math.random()*4);
    let randcolor=btns[rand];
    let randbtn=document.querySelector(`#${randcolor}`);
    btnflash(randbtn);
    gameSeq.push(randcolor);
    console.log("gameSeq : "+gameSeq);
    console.log("userSeq : "+userSeq);
}

function btnpress(){
    let btn=this;
    userflash(btn);
    userColor=btn.getAttribute("id");
    console.log(userColor); 
    userSeq.push(userColor);
    checks();
}

let allbtns = document.querySelectorAll(".btn");
for(let btn of allbtns){
    btn.addEventListener("click",btnpress);   //when we clicked then we add btnpress as callback function
}

function checks(){
    // console.log("color level" + level);
    let idx=userSeq.length-1;
    if(userSeq[idx]===gameSeq[idx]){
        console.log("Correct");
        if(userSeq.length===gameSeq.length){
            setTimeout(levelup,1000);
        }
    }else{
        console.log("Game Over");
        reset();
    }
}
function reset(){
    userSeq=[];
    gameSeq=[];
    level=0;
    started=false;

    document.body.classList.add("game-over");
    setTimeout(function () {
        document.body.classList.remove("game-over");
    }, 200);
    
    h2.innerText="Game Over ! press any key to restart...";
}
