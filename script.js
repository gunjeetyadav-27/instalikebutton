
let box=document.querySelector("#box")
let h1=document.querySelector("h1")

box.addEventListener("dblclick",function(){
h1.style.transform="translate(-50%,-50%) scale(1.8)";
h1.style.opacity=0.8;

setTimeout(function(){
  h1.style.opacity=0
  h1.style.transform="translate(-50%,-50%) scale(0)";//this is added ki wapas se popin jaisa hi feel ho.


},1500)

  })


