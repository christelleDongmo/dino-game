console.log("js charge");
alert("js charge!");
document.addEventListener("DOMContentLoaded",function(){
let dino=document.getElementById("dino");
let startBtn=document.getElementById("startBtn");
let restartBtn=document.getElementById("restartBtn");
let obstacle=document.getElementById("obstacle");
let isJumping=false;
let position=0;
let obstaclePosition=600;
let moveObstacle;
let score =0;
let scoreDisplay=document.getElementById("score");

function jump(){
    if(isJumping) return;
    isJumping=true;
    let upInterval=setInterval(function(){
        if(position>=100){
            clearInterval(upInterval);
            let downInterval=setInterval(function(){
                if(position<=0){
                    clearInterval(downInterval);
                    isJumping=false;
                    position=0;
                }else{
                position-=5;
                dino.style.bottom=position+ "px";
                }
            },20);
        }else{
            position+=5;
            dino.style.bottom=position + "px";
        }
    },20);
}

document.addEventListener("keydown",jump);

function startGame(){
    startBtn.style.display="none";
    restartBtn.style.display="none";
    obstaclePosition=600;
    obstacle.style.left=obstaclePosition + "px";
    dino.style.bottom="0px";
    position=0;
    isJumping=false;
    score=0;
    scoreDisplay.textContent=" score " + score;
    
    moveObstacle=setInterval(function(){
    obstaclePosition-=5;
    obstacle.style.left=obstaclePosition+ "px";
    if(obstaclePosition>50 && obstaclePosition<90 && position<40){
        alert("Game over");
        clearInterval(moveObstacle);
        restartBtn.style.display="inline";
    }
    if(obstaclePosition<-20){
       obstaclePosition=600;
       score++;
       scoreDisplay.textContent=" score " + score;
    } 
},20);
}
startBtn.addEventListener("click",startGame);
      
restartBtn.addEventListener("click",startGame);

});
