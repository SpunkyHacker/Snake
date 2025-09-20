// import React from 'react'
import './Board.css'

function Board({gridSize, snake, food,timer, points,reset,setisAuto,isAuto}:{gridSize:number, snake:{x:number,y:number}[],food:{x:number,y:number}, points:number,timer:number,reset: ()=>void,setisAuto:React.Dispatch<React.SetStateAction<boolean>>,isAuto:boolean}) {

  return (
    <>
      <div className="game-container">
        <div className="stats-container">
          <span className='stats'>Points: {points}</span>
          <button className="stats" onClick={() =>{
            reset()
          }}>Reset</button>
          <button className="stas"
          onClick={()=>{setisAuto(value => !value )}}
          style={{backgroundColor: isAuto?"green":"red"}}>
            AutoPlay
          </button>
          <span className='stats'>Timer: {timer}</span>
        </div>
        <div className='board'>
          {Array.from({ length: gridSize * gridSize }).map((_, index) => {
            const row = Math.floor(index / gridSize);
            const col = index % gridSize;

            const isSnake = snake.some(s => s.x === col && s.y === row);
            const isFood = food.x === col && food.y === row;

            return (
              <div
                key={index}
                className={`cell ${isSnake ? "snake" : ""} ${isFood ? "food" : ""}`}
              />
            );
          })}
        </div>
      </div>
    </>
  )
}

export default Board