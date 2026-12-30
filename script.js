const board = document.querySelector(".board");
const blockWidth=50
const blockHeight=50

const cols = Math.floor(board.clientWidth/blockWidth);
const rows = Math.floor(board.clientHeight/blockHeight);

const blocks = [];
const snake=[{x:1,y:3}];

let dir="down";
let intervalId=null;

for(let row=0;row<rows;row++){
    for(let col=0;col<cols;col++){
        const block=document.createElement("div");
        block.classList.add("block");
        board.appendChild(block);
        block.innerText=`${row}-${col}`;
        blocks[`${row}-${col}`]=block;
    }
}

function render(){
    snake.forEach(segment =>{
        blocks[`${segment.x}-${segment.y}`].classList.add('fill')

    })
}

intervalId=setInterval(()=>{
    let head=null;
    
    if(dir==='left'){
        head={x:snake[0].x,y:snake[0].y-1}
    } else if(dir==='right'){
        head={x:snake[0].x,y:snake[0].y+1}
    } else if(dir==='up'){
        head={x:snake[0].x-1,y:snake[0].y}
    } else if(dir==='down'){
        head={x:snake[0].x+1,y:snake[0].y}
    }

    if(head.x<0 || head.x>=rows || head.y<0 || head.y>=cols){
        alert("Game Over");
        clearInterval(intervalId);
    }

     snake.forEach(segment =>{
        blocks[`${segment.x}-${segment.y}`].classList.remove('fill')

    })

    snake.unshift(head);
    snake.pop();

    snake.forEach(segment =>{
        blocks[`${segment.x}-${segment.y}`].classList.add('fill')

    })

},400)

addEventListener('keydown',(e)=>{
    if(e.key==='ArrowLeft'){
        dir='left'
    } else if(e.key==='ArrowRight'){
        dir='right'
    } else if(e.key==='ArrowUp'){
        dir='up'
    } else if(e.key==='ArrowDown'){
        dir='down'
    }
})