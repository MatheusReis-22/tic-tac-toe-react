import { useState } from 'react';
import Square from '../Square/Square.jsx';
import '../Square/Square.css';
import './Board.css';

const lines = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];

function getWinner(squares) {
  for (const [a,b,c] of lines) if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) return squares[a];
  return null;
}

export default function Board() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);
  const winner = getWinner(squares);
  const draw = !winner && squares.every(Boolean);

  function handleClick(index) {
    if (squares[index] || winner || draw) return;
    const next = squares.slice();
    next[index] = xIsNext ? 'X' : 'O';
    setSquares(next);
    setXIsNext(!xIsNext);
  }

  function newGame() {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
  }

  return <section className="game">
    <p className="status">{winner ? `Vencedor: ${winner}` : draw ? 'Empate' : `Próximo jogador: ${xIsNext ? 'X' : 'O'}`}</p>
    <div className="board">{squares.map((value, index) => <Square key={index} value={value} onClick={() => handleClick(index)} />)}</div>
    <button className="reset" onClick={newGame}>Novo Jogo</button>
  </section>;
}
