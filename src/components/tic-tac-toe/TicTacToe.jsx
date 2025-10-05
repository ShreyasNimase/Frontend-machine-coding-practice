import { useEffect, useState } from "react";
import Board from "./Board";
import "./tic-tac-toe.css";

export default function TicTacToe() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXTurn, setIsXTurn] = useState(true);
  const [winner, setWinner] = useState(null);

  const handleClick = (index) => {
    if (board[index] || winner) return;

    const newBoard = [...board];
    newBoard[index] = isXTurn ? "X" : "O";
    setBoard(newBoard);
    setIsXTurn(!isXTurn);
  };

  useEffect(() => {
    const result = checkWinner(board);
    setWinner(result);
  }, [board]);

  function onReset() {
    setBoard(Array(9).fill(null));
    setIsXTurn(true);
    setWinner(null);
  }

  return (
    <div>
      Welcome to tic-tac-to game !
      <div className="title">
        <h1>TIC TAC TOE</h1>
      </div>
      <div className="board-content">
        <Board board={board} handleClick={handleClick} />
      </div>
      <div className="info">
        {winner ? (
          <h2 style={{ color: "green" }}>
            {winner === "draw" ? "Its DRAW !" : `${winner} WINS !`}
          </h2>
        ) : (
          <h2>Turn : {isXTurn ? "X" : "O"}</h2>
        )}
      </div>
      <div className="reset-btn">
        <button type="reset" onClick={onReset}>
          {" "}
          RESET
        </button>
      </div>
    </div>
  );
}

function checkWinner(board) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  for (let [a, b, c] of lines) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }

  if (board.every(Boolean)) return "draw";

  return null;
}
