const bodyEl = document.querySelector("body");
const inputEL = document.querySelector("input");

inputEL.checked = JSON.parse(localStorage.getItem("Dark Mode"));

updateBody();

function updateBody() {
    if (inputEL.checked) {
        bodyEl.style.background = "black";
    } else {
        bodyEl.style.background = "white";
    }
}

function updateLocalStorage() {
    localStorage.setItem("Dark Mode", JSON.stringify(inputEL.checked));
}

inputEL.addEventListener("input", () => {
    updateBody();
    updateLocalStorage();
})