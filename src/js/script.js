const container = document.querySelector(".container");

let squareQuantity = 16;

const containerSize = 700;
container.style.width = `${containerSize}px`;
container.style.height = `${containerSize}px`;
container.style.backgroundColor = "#c5c5c5";
container.style.display = "flex";
container.style.flexWrap = "wrap";
container.style.overflow = "hidden";

const fetchSquares = () => {

    container.innerHTML = '';

    const squareSize = containerSize / squareQuantity;

    for (let i = 0; i < squareQuantity * squareQuantity; i++) {

        let square = document.createElement("div");

        square.style.width = `${squareSize}px`;
        square.style.height = `${squareSize}px`;
        square.style.boxSizing = "border-box";

        container.appendChild(square);

        square.addEventListener("mouseenter", (e) => {

            if (e.buttons === 1) {

                let squareColor = document.querySelector("#square-color").value;

                square.style.backgroundColor = squareColor;

            }

        });

    }

}

const resetSquares = () => {

    Array.from(container.children).forEach(square => square.style.backgroundColor = "#c5c5c5");

}

const getSquaresQuantity = () => {

    const inputQuantity = document.querySelector("#square-quantity").value;

    if (inputQuantity < 8 || inputQuantity > 64) {

        alert("Digite um número entre 8 e 64!")

        return;

    }

    squareQuantity = Number(inputQuantity);

    fetchSquares();

}

const btnAddQuantity = document.querySelector(".btn-add-quantity").addEventListener("click", () => getSquaresQuantity());

const btnReset = document.querySelector(".btn-reset").addEventListener("click", () => resetSquares());

container.addEventListener("mousedown", (e) => e.preventDefault())

fetchSquares();