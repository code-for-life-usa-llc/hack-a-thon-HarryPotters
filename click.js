let button = document.getElementById("btn")
function randomColors(){
    let color1 = Math.random() * 256
    let color2 = Math.random() * 256
    let color3 = Math.random() * 256
    return `rgb(${color1},${color2},${color3})`
}
function handleClick(){
    // console.log(alert("you just clicked the button"))
    document.body.style.backgroundColor = randomColors()
}
button.addEventListener("click",handleClick)






