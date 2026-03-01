let canvas = document.getElementById("canvas");


let canvasSize = canvas.clientWidth

let numberOfSquares 


const draw = (numberOfSquares) => {
     
     for (let i = 0; i < numberOfSquares ** 2; i++) {
       
        let squaresSize = canvasSize / numberOfSquares
        let squares = document.createElement("div");
        squares.classList.add("squares")
        squares.style.width = squaresSize + "px"
        squares.style.height = squaresSize + "px"
        canvas.appendChild(squares)
        squares.addEventListener("mouseover", function (e) {
            e.target.classList.add("colored-in")
        })
    }

};
let resetbtn = document.getElementById("reset")
resetbtn.addEventListener("click", function (e) {
    canvas.replaceChildren()
     numberOfSquares = prompt("how many sqaures per side? up to 100")
        while (numberOfSquares > 100) {
            numberOfSquares = prompt("please enter a number between 1 and 100")
        }
    draw(numberOfSquares)
})

draw(16)