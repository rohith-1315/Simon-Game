let gameSeq=[];
let userSeq=[];

let btns=["yellow","red","purple","green"];//array used to select the color randomly

let started=false;
let level=0;

let h2 = document.querySelector("h2");

document.addEventListener("keypress",function(){//this function is the first step of the project
    //this function is used to start the game
    if(started==false){//thid line means the game is not started yet
        console.log("Game is started");
        started=true; //if we press any key this turns into true and then the game  is strated
        levelUp();//funciton used to increse the level
    }
});

function gameFlash(btn){
    btn.classList.add("flash");//in the button class list we are adding flash class
    setTimeout(function(){//here in this project flash class is used to change the color from original to white once look after the css page of this project
        btn.classList.remove("flash");
    },250);//to bringing back to its original color from white we remove the flash class with in one second from the class list
}

function userFlash(btn){//this is the function used to flash a button when user cliks the button
    btn.classList.add("userflash");//in the button class list we are adding flash class
    setTimeout(function(){//here in this project flash class is used to change the color from original to white once look after the css page of this project
        btn.classList.remove("userflash");
    },250);//to bringing back to its original color from white we remove the flash class with in one second from the class list
}

function levelUp(){
    userSeq=[];//as we go level by level the userseq should be reseted (level1 1 button ned to be pressed level2 2 buttons needed to be presses level3 3 buttons needed to be pressed for the sake of this we have to reser the userSeq)
    level++;
    h2.innerText=`Level ${level}`;

    let randomIdx=Math.floor(Math.random()*3);
    let randColor=btns[randomIdx];//this and the above line is used to select any random color
    let randombtn=document.querySelector(`.${randColor}`);//used to choose the button class or color class
    // console.log(randomIdx);
    // console.log(randombtn);
    // console.log(randombtn);
    gameSeq.push(randColor);
    console.log(gameSeq);
    gameFlash(randombtn);//we will the pass the random button which is to be flashed for one second
}
//next we will look after how we add eventlistener to the button

function checkAns(idx){
    //console.log("curr level : ",level);
   // let idx=level-1;
    if(userSeq[idx] === gameSeq[idx]){
        //console.log("same value");
        if(userSeq.length == gameSeq.length){//if current level index is equla to last indx then lvel up
            setTimeout(levelUp,1000);//we just delayed the level going up to the next level as the different levels sometimes will be flashing at the same time
        }
    }else{
        h2.innerHTML=`Game over! Your score was<b>${level}</b> <br> Press any key to start.`;//as we cant give tages in innerTEXT that is why we have kept inner html as the score also will be equal to level so we have displayed it
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor="white";
        },150);
        reset();//After the completion of the game we have to reset
    }
}

function btnPress(){
    //console.log(this);//here this is means which button we pressed or clicked
    let btn=this;//here this means which button is clicked or pressed by us
    userFlash(btn);

    userColor=btn.getAttribute("id");//we get the attribute of the color mentioned in html choosen by us
    //console.log(userColor);
    userSeq.push(userColor);

    checkAns(userSeq.length-1);//as we check the last button we pass the last indx
}

let allBtns = document.querySelectorAll(".btn");
for(btn of allBtns){
    btn.addEventListener("click",btnPress);
}

function reset(){
    started=false;
    gameSeq=[];
    userSeq=[];
    level=0;
}