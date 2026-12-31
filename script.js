const board = document.querySelector(".board");
const blockWidth=50
const blockHeight=50
const startBtn=document.querySelector(".btn-start");
const modal=document.querySelector(".modal");
const startGameModal=document.querySelector(".start-game");
const gameOverModal=document.querySelector(".game-over");
const restartBtn=document.querySelector(".btn-restart");

const cols = Math.floor(board.clientWidth/blockWidth);
const rows = Math.floor(board.clientHeight/blockHeight);

const blocks = [];
let snake=[{x:1,y:3}];

let dir="down";
let intervalId=null;
let food ={x:Math.floor(Math.random()*rows),y:Math.floor(Math.random()*cols)};

for(let row=0;row<rows;row++){
    for(let col=0;col<cols;col++){
        const block=document.createElement("div");
        block.classList.add("block");
        board.appendChild(block);
        //block.innerText=`${row}-${col}`;
        blocks[`${row}-${col}`]=block;
    }
}

function render(){
     let head=null;

     blocks[`${food.x}-${food.y}`].classList.add("food");
    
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
        clearInterval(intervalId);
        modal.style.display="flex";
        startGameModal.style.display="none";
        gameOverModal.style.display="flex";
        return;
    }

     snake.forEach(segment =>{
        blocks[`${segment.x}-${segment.y}`].classList.remove('fill')

    })

    snake.unshift(head);
    snake.pop();

    snake.forEach(segment =>{
        blocks[`${segment.x}-${segment.y}`].classList.add('fill')

    })

    if(head.x==food.x && head.y==food.y){
        blocks[`${food.x}-${food.y}`].classList.remove("food");
        food ={x:Math.floor(Math.random()*rows),y:Math.floor(Math.random()*cols)};
        blocks[`${food.x}-${food.y}`].classList.add("food");
        snake.unshift(head);

    }
}

// intervalId=setInterval(()=>{
//    render();

// },300)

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

startBtn.addEventListener('click',()=>{
    modal.style.display="none";
    intervalId=setInterval(()=>{
        render();
    },300)
})

function restartGame(){
    modal.style.display="none";
    dir="down";
    blocks[`${food.x}-${food.y}`].classList.remove("food");
    snake.forEach(segment=>{
        blocks[`${segment.x}-${segment.y}`].classList.remove('fill');
    })

    snake=[{x:1,y:3}];
    food ={x:Math.floor(Math.random()*rows),y:Math.floor(Math.random()*cols)};
     intervalId=setInterval(()=>{
        render();
    },300)

}

restartBtn.addEventListener('click',restartGame);


