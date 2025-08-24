const TETROMINOES = [
  [
    [1, 1, 1, 1]
  ],


  [
    [1, 1],
    [1, 1]
  ],


  [
    [0, 1, 0],
    [1, 1, 1]
  ],


  [
    [1, 0, 0],
    [1, 1, 1]
  ],


  [
    [0, 0, 1],
    [1, 1, 1]
  ],

  
  [
    [0, 1, 1],
    [1, 1, 0]
  ],

  [
    [1, 1, 0],
    [0, 1, 1]
  ]
];

let color=[
    "#FFFFFF","#4AF39B", "#D10CE2", "#1F88C6", "#FFD633", "#76A3E8", "#C9421B", "#12FF77"

]
let scoreboard=document.querySelector("h2");
let score=0;
function collision(x,y,rotatedPiece){
    let piece=rotatedPiece || info.piece;
    for(let i=0;i<piece.length;i++){
        for(let j=0;j<piece[i].length;j++){
            if(piece[i][j]==1){
                let p=x+j;
                let q=y+i;
                if(p>=0 && p<col && q>=0 && q<row){
                    if(grid[q][p]>0){
                        return true; 
                    }
                  

                } else{
                    return true;
                }
            }
        }

    }
    return false;
}


const row=20;
const col=10;
let canvas=document.querySelector("#tetris");
let ctx=canvas.getContext("2d");
ctx.scale(30,30);
function generate(){
    let num = Math.floor(Math.random() * 7);
    let piece=TETROMINOES[num];
    let colorindex=num+1;
    let x=4;
    let y=0;
    return{piece,colorindex,x,y}
}
let info=generate();

setInterval(newstate,500);
function newstate(){
    checkgrid();
    if(info==null){
        info=generate();
        renderpiece();

    }
    movedown()
};
let grid=generateGrid();


function renderpiece(){
    let piece=info.piece;
    for(let i=0;i<piece.length;i++){
        for(let j=0;j<piece[i].length;j++){
            if(piece[i][j]==1){
                ctx.fillStyle=color[info.colorindex];
                ctx.fillRect(info.x +j,info.y+i,1,1);
            }
        }
    }
}
renderpiece();
function rotate(){
    if(!info) return;

    let piece = info.piece;
    let rows = piece.length;
    let cols = piece[0].length;

    let rotatedPiece = [];
    for(let i = 0; i < cols; i++){
        rotatedPiece[i] = [];
        for(let j = 0; j < rows; j++){
            rotatedPiece[i][j] = piece[rows - j - 1][i];
        }
    }
    if(!collision(info.x, info.y, rotatedPiece)){
        info.piece = rotatedPiece;
    }

    redergrid();
}


function movedown(){
    if(!collision(info.x,info.y+1))
     info.y+=1;
     else{
        
        for(let i=0;i<info.piece.length;i++){
            for(let j=0;j<info.piece[i].length;j++){
                if(info.piece[i][j]==1){
                let p=info.x+j;
                let q=info.y+i;
                grid[q][p]=info.colorindex;
                }
            }
        }
        if(info.y==0){
            alert("GAME OVER");
            grid=generateGrid()
        }
        info=null;
    }
    redergrid();
}

function generateGrid(){
    let grid = [];                   

    for(let i = 0; i < row; i++){   
        grid.push([]);               

        for(let j = 0; j < col; j++){ 
            grid[i].push(0);           
        }
    }
    return grid;
}
function redergrid(){
   for(let i =0;i<grid.length;i++){
    for(let j=0;j<grid[i].length;j++){
        ctx.fillStyle=color[grid[i][j]];
        ctx.fillRect(j,i,1,1);
    }

   }    
   renderpiece()

}



function moveleft(){
  if(!collision(info.x-1,info.y))
     info.x-=1;
    redergrid();
    
 
    
}
function moveright(){
    if(!collision(info.x+1,info.y))
      info.x+=1;
    redergrid();
     
}
document.addEventListener("keydown",function(e){
    
    if(e.key=="s"){
        movedown();
    }
    else if(e.key=="a"){
        moveleft();
    }
    else if(e.key=="d"){
        moveright();
    }
    else if(e.key=="w"){
        rotate()
    }
})
function checkgrid(){
    let count=0;
    for(let i = 0; i < grid.length; i++){
    let allFilled = true;

    for(let j = 0; j < grid[i].length; j++){ 
        if(grid[i][j] == 0){  
            allFilled = false;
        }
    }

    if(allFilled){ 
        grid.splice(i, 1);               
        grid.unshift([0,0,0,0,0,0,0,0,0,0]);
        count++;
    }
}
if(count==1){
    score+=100;
}
else if(count==2){
    score+=200;
}
else if(count==3){
    score+=400;
}
else if(count>3){
    score+=1000;
}
scoreboard.innerHTML="Score" + score;

}





