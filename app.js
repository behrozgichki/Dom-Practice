// const heading = document.querySelector("#head");

// head.innerHTML = "hello World"
// console.log(head.innerHTML);


// const para = document.querySelector("#para")
// para.innerHTML = "testing"
// console.log(para.innerHTML);


// const heading = document.querySelector("h1");

// heading.innerHTML = "hellow"


// function testing(){
//     console.log("hello world");
    
// }



// const input = document.querySelector("#input")
//  const result = document.querySelector("#dusra")
// function greetUser(){
//     console.log(input.value);
//     dusra.innerHTML = "Hello " + input.value
    
// }

// const on = document.querySelector ("#on")
// const off = document.querySelector("#off")

function testing(){
    console.log(on.innerHTML);
    console.log(off.innerHTML);
    
    if(on.innerHTML === "Onn"){
        on.innerHTML = "OFF"
        off.innerHTML = "Turn On"

    }else {
        on.innerHTML = "Onn"
        off.innerHTML = "Turn Off"
    }
}


const body = document.querySelector("body")

function changeColor(color){
    console.log(color)
    body.style.backgroundColor = color
    body.style.color = color

}


