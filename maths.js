let game= document.querySelector("#start");
let time= document.querySelector(".Time");
let timeValue= document.querySelector(".Timevalue");
let gameOver= document.querySelector(".gameover");
let Num1= document.querySelector(".num1");
let operator= document.querySelector(".operator");
let Num2 = document.querySelector(".num2");
let firstDigit;
let secondDigit;
let Wrong= document.querySelector(".wrong");
let correct= document.querySelector(".Correct");
let scoreVal= document.querySelector("#scorevalue");
let lastVal= document.querySelector(".value");


// function count(data){
//     return new Promise((resolve,reject) =>{    
//         setTimeout(function (){
            
//             timeValue.innerText=data;
//             resolve();
            
//         },1000)
//         if(data==0){
//             // gameOver.style.display="block";
//             reject();

//         }
//   })

// }
// async function counter(){
//     for(let data=10;data>=0;data--){
//         await count(data);
//     }
// }
let playing= false;
let timeRemaining;
let stopCount;
let answer;
let correctPosition;
let  wrongAns;
let score;

game.addEventListener("click",function (){
    if(playing== true){
        location.reload();
    }else{
        playing= true;
        timeRemaining= 30;
     this.innerText="Reset Game";
     time.style.display="block";
     timeValue.innerText= timeRemaining;
     count();
     console.log(`first digit=${firstDigit} and second digit=${secondDigit}`);
     
     gameOver.style.display="none";
     questionAns();
     score=0;
    }
})
for(let i=1;i<5;i++){
    document.querySelector("#box"+i).onclick=function(){
    if(playing==true){
        if(this.innerText==answer){
            score++;
            scoreVal.innerText=score;
            correct.style.display="block";
            Wrong.style.display="none";
            setTimeout(function(){
                correct.style.display="none";
            },1000);
            questionAns();


        }else{
            Wrong.style.display="block";
            correct.style.display="none";
            setTimeout(function(){
                Wrong.style.display="none";
            },1000);
        }
    }
}
}


function count(){
      stopCount=setInterval(function (){
        timeRemaining--;
        timeValue.innerHTML= timeRemaining;
        if(timeRemaining==0){
            clearInterval(stopCount);
            gameOver.style.display="block";
            time.style.display="none"
            Wrong.style.display="none";
            correct.style.display="none";
            game.innerHTML="Start Game";
            lastVal.innerText= score;
            playing= false;

        }
        
     },1000)
}
function questionAns(){
    firstDigit= Math.floor(Math.random()*100);
    secondDigit= Math.floor(Math.random()*100);
    Num1.innerText= firstDigit;
    operator.innerText= "x";
    Num2.innerText= secondDigit;
    answer= firstDigit*secondDigit;
    console.log(`correct answer = ${answer}`);
    correctPosition= Math.floor(Math.random()*4)+1;
    console.log(`correct position = ${correctPosition}`);
    document.getElementById("box"+correctPosition).innerText= answer;
    for(let i=1;i<5;i++){
        if(i!== correctPosition){
            do{
                wrongAns=(Math.floor(Math.random()*100)+1)*(Math.floor(Math.random()*100)+1);
                 document.getElementById("box"+i).innerText
                 = wrongAns;
            }while(wrongAns==answer)

        }
    }
}
    








