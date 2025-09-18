const boxes=document.querySelectorAll(".box");
let turn0=true;
const msg=document.querySelector(".msg");
const msgContainer=document.querySelector(".msg-container");
const resetGame=document.querySelector("#resetGame");
const newGame=document.querySelector("#newGame");
// const resetGame=document.querySelector(".resetGame");
let count=0;
let isWinner =false;






const winPatern=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6],
];

boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        if(turn0){
            box.innerText="0";
            turn0=false;
        }else{
            box.innerText="X";
            turn0=true;
        }
        box.disable=true;
        count=count+1;
        console.log(count);
        let isWinner =winner();
        if(count===9&& !isWinner){
            console.log("Draw");
            printDraw();
        }
        

})})

const winner=()=>{
    for (let patern of winPatern){
       let posVal1=boxes[patern[0]].innerText;
       let posVal2=boxes[patern[1]].innerText;
        let posVal3=boxes[patern[2]].innerText;
        if(posVal1!=""&& posVal2!=""&&posVal3!=""){
            if(posVal1===posVal2 && posVal2===posVal3){
                console.log(posVal1);
                printWinner(posVal1);
                return true;
            }
        }
    } 
}

const printWinner=(winnerName)=>{
    msg.innerText=`Congragulation, ${winnerName} won the game`;
    msgContainer.classList.remove("hide");
    disableAll();
    }
const disableAll=()=>{
    for(let box of boxes){
        box.disable=true;
    }
}

const reset=()=>{
    isWinner=false;
    count=0;
    console.log("button was clicked");
    turn0=true;
    for(let box of boxes){
        box.innerText="";}
        msgContainer.classList.add("hide");
        enableAll();
    
}
const enableAll=()=>{
    for(let box of boxes){
        box.disable=false;
    }
}
resetGame.addEventListener("click",reset);
newGame.addEventListener("click",reset);

const printDraw=()=>{
    
    msg.innerText="Its a Draw";
    msgContainer.classList.remove("hide");
    disableAll();

}