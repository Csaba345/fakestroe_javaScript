import Services from "./Services.js"
import Termekek from "./Termekek.js"

const taroloElem=document.querySelector(".tartalom")
const termekekElem=document.querySelector("#termekek")
const termekElem=document.querySelector("#felhasznalok")
let lista=[]
const services=new Services()



termekekElem.addEventListener("click", ()=>{
    services.getAdat('https://fakestoreapi.com/products',termekMegjeleneit)
})

termekElem.addEventListener("click", ()=>{
    fetch('https://fakestoreapi.com/users')
})

function termekMegjeleneit(data){
    console.log(data)
    lista=data
    console.log(lista)
    new Termekek(data,taroloElem)
}