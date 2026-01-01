var timer = 30;
var rng = 0;
var score = 0;

function bubbling(){
var clutter = "";

for(i = 0;i<152;i++){
    var rn = Math.floor(Math.random()*10);
    clutter += `<div class="bubble">${rn}</div>`;
}

document.querySelector("#bottom") .innerHTML = clutter;
}

function runtime(){
   var timeint = setInterval(function () {
        if(timer>0){
        timer--;
        document.querySelector("#timing").textContent = timer;
        }
        else{
            clearInterval(timer);
            document.querySelector("#bottom").textContent = `Game Over`;
        }
    },1000);
}

function getNewhit(){
    rng = Math.floor(Math.random()*10);
    document.querySelector("#hitting").textContent = rng;
}

function incScore(){
    score += 10;
    document.querySelector("#scoring").textContent = score;

}

document.querySelector("#bottom").addEventListener("click", function(dets){
    var clickednum = Number(dets.target.textContent);
    if (clickednum === rng){
        incScore();
        getNewhit();
        bubbling();
    }
})

getNewhit();
runtime();
bubbling();
