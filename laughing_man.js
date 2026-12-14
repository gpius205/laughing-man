const SQUARE_COUNT = 3;
const TIMER_SPEED = 100;
const SPEED = 10;
const firstSquare = document.querySelector("#square");
const ORIGINAL_IMG = "laughing_man.jpg";
const HOVER_IMG = "orochimaru.jpg";



firstSquare.style.left = "225px"; 
firstSquare.style.top = "175px";

firstSquare.addEventListener("click", ()=>{
    alert("OMG YOU CLICKED ME");
});
firstSquare.addEventListener("mouseover", ()=> {
    firstSquare.style.backgroundColor = getColor();
})

function getColor() {
    let r = Math.floor(Math.random() * 256);
    let g = Math.floor(Math.random() * 256);
    let b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
}

let box = document.querySelector("#box");
for(let i = 0; i<SQUARE_COUNT; i++){
    let square = document.createElement("img");
    square.src = ORIGINAL_IMG;
    square.alt = "Catch the Laughing Man";
    square.className = "square";
    square.style.left = "225px";
    square.style.top = "175px";
    box.appendChild(square);

    square.addEventListener("mouseover", () => {
        square.src = HOVER_IMG;
    });
    square.addEventListener("mouseout", () => {
        square.src = ORIGINAL_IMG;
    });
}
 
Array.from(box.children).forEach(
    (element) =>{
        let dx = SPEED *(Math.random()*2-1);
        let dy = SPEED * (Math.random()*2-1);
        let x = parseInt(element.style.left);
        let y = parseInt(element.style.top);
        setInterval(()=>{
            if(x<=0 || x>= 450){
                dx *= -1;
                x = Math.max(0, Math.min(x,450));
                element.style.backgroundColor = getColor();
                element.style.borderColor = getColor();
            }
            if(y<=0 || y>= 350){
                dy *= -1;
                y = Math.max(0, Math.min(y,350));
                element.style.backgroundColor = getColor();
                element.style.borderColor = getColor();
            }
            x = x+dx;
            y = y+dy;
            element.style.left = x + "px";
            element.style.top = y + "px";
        },TIMER_SPEED);
    }
);