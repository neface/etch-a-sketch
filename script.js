const container = document.querySelector("#container");

container.addEventListener("mouseover", (e) => {
    let currentOpacity = Number(e.target.dataset.opacity || 0);
    
    if (currentOpacity >= 1) return;

    currentOpacity += 0.1;
    e.target.dataset.opacity = currentOpacity;
    
    if (!e.target.dataset.r) {
        e.target.dataset.r = Math.floor(Math.random() * 256);
        e.target.dataset.g = Math.floor(Math.random() * 256);
        e.target.dataset.b = Math.floor(Math.random() * 256);
    }
    
    const r = e.target.dataset.r;
    const g = e.target.dataset.g;
    const b = e.target.dataset.b;
    
    e.target.style.backgroundColor = `rgba(${r}, ${g}, ${b}, ${currentOpacity})`;
});

const gridSizeBtn = document.querySelector("#grid-size-btn");
gridSizeBtn.addEventListener("click", () => {
    const gridSize = prompt("Enter grid size:");
    if (gridSize > 100 || gridSize < 1) {
        alert("Grid size must be between 1 and 100");
        return;
    }
    container.innerHTML = "";
    for (let i = 0; i < gridSize * gridSize; i++) {
        const cell = document.createElement("div");
        cell.classList.add("grid-cell");
        cell.style.flex = `1 0 calc(100% / ${gridSize})`;
        container.appendChild(cell);
    }
});