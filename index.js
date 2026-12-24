let test = document.getElementById("test");

let myContent= document.getElementById("myContent");

let  title= document.getElementById("myTitle")

let mybutton= document.getElementById("myButton")

let myModal= document.getElementById("myModal")

let myclose= document.getElementById("myclose")

let headerlogo= document.getElementById("headerlogo")

let menuTrigger = document.getElementById("menuTrigger")

let headerMenu = document.getElementById("headerMenu")

menuTrigger.onclick = function() {
    $("#headerMenu").slideToggle(500);
}

$("#headerMenu a").click(function() {
    if(headerMenu.style.display === "block") {
        $("headerMenu").slideUp(500);
    }
});














mybutton.onclick =function () {
myModal.style.display="block"
setTimeout(opacity,100)
}

title.onclick = function () {
    title.style.color = "black"
}
myclose.onclick=function() {
   myContent.style.opacity="0"
   setTimeout(none,1000)
}

test.onclick = function() {
    test.style.backgroundColor = "red"
    test.style.marginLeft = "25px"
}
function opacity() {
  myContent.style.opacity = "1";
  
}
function none() {
    myModal.style.display="none"
}

