let num1 = 0
let num2 = 0

document.getElementById("display1-el").textContent = num1
document.getElementById("display2-el").textContent = num2

function add1home(){
    num1 += 1
    document.getElementById("display1-el").textContent = num1
}

function add2home(){
    num1 += 2
    document.getElementById("display1-el").textContent = num1
}

function add3home(){
    num1 += 3
    document.getElementById("display1-el").textContent = num1
}

function add1guest(){
    num2 += 1
    document.getElementById("display2-el").textContent = num2
}

function add2guest(){
    num2 += 2
    document.getElementById("display2-el").textContent = num2
}

function add3guest(){
    num2 += 3
    document.getElementById("display2-el").textContent = num2
}
function reset(){
    num1 = 0
    num2 = 0
    document.getElementById("display1-el").textContent = 0
    document.getElementById("display2-el").textContent = 0
}