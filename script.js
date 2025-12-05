const cards = document.querySelectorAll('.card');
const lists = document.querySelectorAll('.list');

for (let card of cards) {
    card.addEventListener('dragstart', dragStart);
    card.addEventListener('dragend', dragEnd);
}

for (let list of lists) {
    list.addEventListener("dragover", dragOver);
    list.addEventListener("dragenter", dragEnter);
    list.addEventListener("dragleave", dragLeave);
    list.addEventListener("drop", dragDrop);
}

function dragStart(e) {
    // allows drag location to know which element is being moved when you release it
    e.dataTransfer.setData("text/plain", e.target.id);
}

function dragEnd() {
    console.log("Drag ended");
}

function dragOver(e) {
    e.preventDefault();
}

function dragEnter(e) {
    e.preventDefault();
    e.target.classList.add("over");
}

function dragLeave(e) {
    e.classList.remove("over");
}

function dragDrop(e) {
    const id = e.dataTransfer.getData("text");
    const card = document.getElementById(id);
    this.appendChild(card);
    this.classList.remove("over");
}
