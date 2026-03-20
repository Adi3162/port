const text = ["Java Developer","Web Developer","Programmer"];

let i = 0;
let j = 0;
let currentText = "";
let isDeleting = false;

function typeEffect(){

currentText = text[i];

if(!isDeleting){
document.getElementById("typing").textContent = currentText.substring(0,j++);
}
else{
document.getElementById("typing").textContent = currentText.substring(0,j--);
}

if(j == currentText.length){
isDeleting = true;
}

if(j == 0){
isDeleting = false;
i++;

if(i == text.length){
i = 0;
}
}

setTimeout(typeEffect,150);
}

typeEffect();

document.getElementById("contactForm").addEventListener("submit",function(e){

e.preventDefault();

alert("Message Sent Successfully!");

});