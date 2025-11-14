// DOM 
// Document Object Model 
const name = "Hello Maisha"
const heading = document.querySelector("h1")
const button = document.querySelector("button")

button.addEventListener("click", ()=>{
     heading.innerText= name
})
