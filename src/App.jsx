import { useState } from 'react'
import './App.css'
import { calculateWinner } from './utils/calculateWinner';
import {resetGame} from './utils/newGame';

import Board from'./Board'


  function App() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);

  const handleSquareClick = (index) => {
    if (squares[index] !== null || calculateWinner(squares)) return;
    const newSquares = [...squares];
    newSquares[index] = isXNext ? "X" : "O";

  
    setSquares(newSquares);
    setIsXNext(!isXNext);
  };
  
  const winner = calculateWinner(squares);
  const isDraw = !winner && squares.every(s => s !== null);
  const newgame= ()=>{
     const { squares, isXNext } = resetGame();
    setSquares(squares);
    setIsXNext(isXNext);
  }

  return (
    <div>
      <h1>Tic Tac Toe</h1>
       <p>
        {winner
          ? `Winner: ${winner} `
          : isDraw
          ? "It's a Draw "
          : `Player: ${isXNext ? "X" : "O"} will play`}
      </p>
      <Board squares={squares} onsquareClick={handleSquareClick} />
       <button onClick={newgame}>New Game</button>
      <button onClick={newgame}>Reset</button>
      
    </div>
  );
}



export default App
