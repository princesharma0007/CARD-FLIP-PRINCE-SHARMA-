let game={
    matchingcards : 0, 
    playerStats:{}
}
  const playerstats={
    wins: 0,
    loss: 0,
    history : Date.now(),
    timetaken:0

 }

let firstcard,secondcard;

 let moves=0;
 let cardcounter=0;
let timecounter=0;
let seconds=0,minutes=0,hours=0;
let main = document.getElementById("main-div");
let movebtn = document.getElementById("moves-btn");
let timerbtn = document.getElementById("time-btn");
let playerStats = document.getElementById("stats");
let startbtn = document.getElementById("start-btn");
let ResetBtn = document.getElementById("reset-btn");

let one= document.getElementById("one");
let Two = document.getElementById("two");
let Three = document.getElementById("three");
let Four = document.getElementById("four");
let Five = document.getElementById("five");
let Six = document.getElementById("six");
let Seven = document.getElementById("seven");
let Eight = document.getElementById("eight");
let Nine = document.getElementById("nine");
let Ten = document.getElementById("ten");
let Eleven = document.getElementById("eleven");
let Twelve = document.getElementById("twelve");
let Thirteen = document.getElementById("thirteen");
let Fourteen = document.getElementById("fourteen");
let Fifteen = document.getElementById("fifteen");
let Sixteen = document.getElementById("sixteen");
let isstart=false;

main.addEventListener("click", function (event) {
    if (event.target.closest("#start-btn")) {
        isstart=true;
      startTimer();
   
    }
    else if (event.target.closest("#reset-btn")) {
        window.location.href = "index.html";
    }

    else if (event.target.closest("#stats")) {
        let div = document.createElement("div");

     div.className = "relative w-full bg-white border border-gray-300 p-5 mb-4 rounded-lg shadow-sm cursor-default";
     div.dataset.wins = playerStats.wins;
     div.dataset.loss = playerStats.loss;
     div.dataset.history=playerStats.history

    div.innerHTML = `
    
        <h3 class=" text-xl font-bold pr-10"> ${playerStats.wins}</h3>
      <h3 class=" text-xl font-bold pr-10"> ${playerStats.loss}</h3>
        <h5 class="posted-time text-sm text-gray-500">${playerStats.history}</h5>
    `;

    }
    else if (event.target.closest("#one") && isstart==true) {
        one.innerHTML=`<div id="one" class="bg-blue-600 h-20 w-20 rounded-lg bg-blue-600 text-center text-3xl py-5 ">  🛑  </div>`;
        
        if(moves % 2 === 0){
            firstcard = "🛑";
        } else {
            secondcard = "🛑";
        }
        moves++; 

        if (moves % 2 === 0){
            if(firstcard == secondcard){
                game.matchingcards++;
                console.log("match successfully");
            }
            else{
               console.log("match unsuccessfully"); 
            }
        }
    }
    else if (event.target.closest("#two")&& isstart==true) {
        Two.innerHTML=`<div id="one" class="bg-blue-600 h-20 w-20 rounded-lg bg-blue-600 text-center  text-3xl py-5 ">  🛑  </div>`;
        
        if(moves % 2 === 0){
            firstcard = "🛑";
        } else {
            secondcard = "🛑";
        }
        moves++;

        if (moves % 2 === 0){
            if(firstcard == secondcard){
                game.matchingcards++;
                console.log("match successfully");
            }
               else{
               console.log("match unsuccessfully"); 
            }
        }
    }
    else if (event.target.closest("#three")&& isstart==true) {
        Three.innerHTML=`<div id="one" class="bg-blue-600 h-20 w-20 rounded-lg bg-blue-600 text-center  text-3xl py-5 ">  🥶  </div>`;
        
        if(moves % 2 === 0){
            firstcard = "🥶";
        } else {
            secondcard = "🥶";
        }
        moves++;

        if (moves % 2 === 0){
            if(firstcard == secondcard){
                game.matchingcards++;
                console.log("match successfully");
            }
               else{
               console.log("match unsuccessfully"); 
            }
        }
    }
    else if (event.target.closest("#four")&& isstart==true) {
        Four.innerHTML=`<div id="one" class="bg-blue-600 h-20 w-20 rounded-lg bg-blue-600 text-center py-5  text-3xl">  🥶  </div>`;
        
        if(moves % 2 === 0){
            firstcard = "🥶";
        } else {
            secondcard = "🥶";
        }
        moves++;

        if (moves % 2 === 0){
            if(firstcard == secondcard){
                game.matchingcards++;
                console.log("match successfully");
            }
               else{
               console.log("match unsuccessfully"); 
            }
        }
    }
    else if (event.target.closest("#five")&& isstart==true) {
        Five.innerHTML=`<div id="one" class="bg-blue-600 h-20 w-20 rounded-lg bg-blue-600 text-center py-5  text-3xl ">  🐼  </div>`;
        
        if(moves % 2 === 0){
            firstcard = "🐼";
        } else {
            secondcard = "🐼";
        }
        moves++;

        if (moves % 2 === 0){
            if(firstcard == secondcard){
                game.matchingcards++;
                console.log("match successfully");
            }
               else{
               console.log("match unsuccessfully"); 
            }
        }
    }
    else if (event.target.closest("#six")&& isstart==true) {
        Six.innerHTML=`<div id="one" class="bg-blue-600 h-20 w-20 rounded-lg bg-blue-600 text-center py-5  text-3xl ">  🐼  </div>`;
        
        if(moves % 2 === 0){
            firstcard = "🐼";
        } else {
            secondcard = "🐼";
        }
        moves++;

        if (moves % 2 === 0){
            if(firstcard == secondcard){
                game.matchingcards++;
                console.log("match successfully");
            }
               else{
               console.log("match unsuccessfully"); 
            }
        }
    }
    else if (event.target.closest("#seven")&& isstart==true) {
        Seven.innerHTML=`<div id="one" class="bg-blue-600 h-20 w-20 rounded-lg bg-blue-600 text-center py-5  text-3xl">  🌔  </div>`;
        
        if(moves % 2 === 0){
            firstcard = "🌔";
        } else {
            secondcard = "🌔";
        }
        moves++;

        if (moves % 2 === 0){
            if(firstcard == secondcard){
                game.matchingcards++;
                console.log("match successfully");
            }
               else{
               console.log("match unsuccessfully"); 
            }
        }
    }
    else if (event.target.closest("#eight")&& isstart==true) {
        Eight.innerHTML=`<div id="one" class="bg-blue-600 h-20 w-20 rounded-lg bg-blue-600 text-center py-5  text-3xl">  🌔  </div>`;
        
        if(moves % 2 === 0){
            firstcard = "🌔";
        } else {
            secondcard = "🌔";
        }
        moves++;

        if (moves % 2 === 0){
            if(firstcard == secondcard){
                game.matchingcards++;
                console.log("match successfully");
            }
               else{
               console.log("match unsuccessfully"); 
            }
        }
    }
    else if (event.target.closest("#nine")&& isstart==true) {
        Nine.innerHTML=`<div id="one" class="bg-blue-600 h-20 w-20 rounded-lg bg-blue-600 text-center py-5  text-3xl">  ⚽️  </div>`;
        
        if(moves % 2 === 0){
            firstcard = "⚽️";
        } else {
            secondcard = "⚽️";
        }
        moves++;

        if (moves % 2 === 0){
            if(firstcard == secondcard){
                game.matchingcards++;
                console.log("match successfully");
            }
               else{
               console.log("match unsuccessfully"); 
            }
        }
    }
    else if (event.target.closest("#ten")&& isstart==true) {
        Ten.innerHTML=`<div id="one" class="bg-blue-600 h-20 w-20 rounded-lg bg-blue-600 text-center py-5  text-3xl">  ⚽️  </div>`;
        
        if(moves % 2 === 0){
            firstcard = "⚽️";
        } else {
            secondcard = "⚽️";
        }
        moves++;

        if (moves % 2 === 0){
            if(firstcard == secondcard){
                game.matchingcards++;
                console.log("match successfully");
            }
               else{
               console.log("match unsuccessfully"); 
            }
        }
    }
    else if (event.target.closest("#eleven")&& isstart==true) {
        Eleven.innerHTML=`<div id="one" class="bg-blue-600 h-20 w-20 rounded-lg bg-blue-600 text-center py-5  text-3xl">  ⭕️  </div>`;
        
        if(moves % 2 === 0){
            firstcard = "⭕️";
        } else {
            secondcard = "⭕️";
        }
        moves++;

        if (moves % 2 === 0){
            if(firstcard == secondcard){
                game.matchingcards++;
                console.log("match successfully");
            }
               else{
               console.log("match unsuccessfully"); 
            }
        }
    }
    else if (event.target.closest("#twelve")&& isstart==true) {
        Twelve.innerHTML=`<div id="one" class="bg-blue-600 h-20 w-20 rounded-lg bg-blue-600 text-center py-5  text-3xl">  ⭕️  </div>`;
        
        if(moves % 2 === 0){
            firstcard = "⭕️";
        } else {
            secondcard = "⭕️";
        }
        moves++;

        if (moves % 2 === 0){
            if(firstcard == secondcard){
                game.matchingcards++;
                console.log("match successfully");
            }
               else{
               console.log("match unsuccessfully"); 
            }
        }
    }
    else if (event.target.closest("#thirteen")&& isstart==true){
        Thirteen.innerHTML=`<div id="one" class="bg-blue-600 h-20 w-20 rounded-lg bg-blue-600 text-center py-5  text-3xl">  🟢  </div>`;
        
        if(moves % 2 === 0){
            firstcard = "🟢";
        } else {
            secondcard = "🟢";
        }
        moves++;

        if (moves % 2 === 0){
            if(firstcard == secondcard){
                game.matchingcards++;
                console.log("match successfully");
            }
               else{
               console.log("match unsuccessfully"); 
            }
        }
    }
    else if (event.target.closest("#fourteen")&& isstart==true) {
        Fourteen.innerHTML=`<div id="one" class="bg-blue-600 h-20 w-20 rounded-lg hover:bg-blue-600 text-center py-5  text-3xl">  🟢  </div>`;
        
        if(moves % 2 === 0){
            firstcard = "🟢";
        } else {
            secondcard = "🟢";
        }
        moves++;

        if (moves % 2 === 0){
            if(firstcard == secondcard){
                game.matchingcards++;
                console.log("match successfully");
            }
               else{
               console.log("match unsuccessfully"); 
            }
        }
    }
    else if (event.target.closest("#fifteen")&& isstart==true){
        Fifteen.innerHTML=`<div id="one" class="bg-blue-600 h-20 w-20 rounded-lg hover:bg-blue-600 text-center py-5  text-3xl">  ⛔︎  </div>`;
        
        if(moves % 2 === 0){
            firstcard = "⛔︎";
        } else {
            secondcard = "⛔︎";
        }
        moves++;
         if (moves % 2 === 0){
            if(firstcard == secondcard){
                game.matchingcards++;
                console.log("match successfully");
            }
               else{
               console.log("match unsuccessfully"); 
            }
        }

    }
}
);
function startTimer(){
    let seconds = 0, minutes = 0, hours = 0;
    setInterval(() => { seconds++; 
        if (seconds === 60) {
             seconds = 0;
              minutes++; }
 else if (minutes === 60) { 
    minutes = 0; hours++; } 
    timecounter = `${hours}:${minutes}:${seconds}`;
     timerbtn.textContent=`${timecounter}`; 
     playerStats.timetaken=timecounter; 
     movebtn.innerHTML= `<button id="moves-btn" class=" bg-white "> <span> MOVES: ${moves}</span> </button>`;}, 1000);}   