console.log("Welcome to Tauhid Portfolio");

const cards=document.querySelectorAll(".card");

cards.forEach(card=>{

card.addEventListener("mouseover",()=>{

card.style.cursor="pointer";

});

});