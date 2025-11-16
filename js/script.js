// DOM 
// Document Object Model
// let button = document.querySelector("button")
// let heading = document.querySelector("h1")
// let red = document.querySelector(".red") 
// let green = document.querySelector(".green")

// red.addEventListener("click", ()=>{
//      document.body.style.background="red"
//      heading.style.color="white"
//      button.style.background="red"
//      green.style.background="red"
// })

// green.addEventListener("click", ()=>{
//      document.body.style.background="green"
// })
// ====================================================
// function x() {
//      addEventListener('click', ()=>{
//      document.body.style.background="red"
// })
// }
// ====================================================

const inputName = document.querySelector("input")
console.log(inputName);

inputName.addEventListener("keyup", ()=>{
     console.log(inputName.value);
})
