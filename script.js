// ==========================
// Перелистывание книги
// ==========================

const pages = document.querySelectorAll(".page");

let current = 0;

function showPage(index){

    pages.forEach((page,i)=>{

        page.classList.remove("active");
        page.classList.remove("flip");

        if(i < index){
            page.classList.add("flip");
        }

    });

    pages[index].classList.add("active");

}

document.querySelectorAll(".next").forEach(btn=>{

    btn.onclick=()=>{

        if(current < pages.length-1){

            current++;

            showPage(current);

        }

    }

});

document.querySelectorAll(".prev").forEach(btn=>{

    btn.onclick=()=>{

        if(current>0){

            current--;

            showPage(current);

        }

    }

});

showPage(0);

// ==========================
// Сердечки
// ==========================

const container=document.getElementById("hearts");

const symbols=[

"❤️",
"💖",
"💕",
"💘",
"💋",
"🌹",
"🔥❤️"

];

function createItem(){

    const div=document.createElement("div");

    const symbol=symbols[
        Math.floor(Math.random()*symbols.length)
    ];

    div.innerHTML=symbol;

    div.style.left=Math.random()*100+"vw";

    div.style.fontSize=(20+Math.random()*60)+"px";

    div.style.animationDuration=(8+Math.random()*10)+"s";

    div.style.animationDelay=Math.random()*2+"s";

    if(symbol=="🔥❤️"){

        div.className="fire";

    }

    else if(symbol=="💋"){

        div.className="kiss";

    }

    else if(symbol=="💘"){

        div.className="arrow";

    }

    else if(symbol=="🌹"){

        div.className="rose";

    }

    else{

        div.className="heart";

    }

    container.appendChild(div);

    setTimeout(()=>{

        div.remove();

    },18000);

}

// создаём сразу много элементов

for(let i=0;i<20;i++){

    setTimeout(createItem,i*300);

}

// потом создаём постоянно

setInterval(createItem,250);

// ==========================
// Небольшое мерцание книги
// ==========================

setInterval(()=>{

    document.querySelector(".book").style.boxShadow=
    "0 0 "+(20+Math.random()*30)+"px rgba(255,0,80,.5)";

},1000);