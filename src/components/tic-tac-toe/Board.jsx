import "./tic-tac-toe.css";

export default function Board(props) {
  const { board, handleClick } = props;

  return (
    <div className="board-container">
      <div className="row">
        {[0, 1, 2].map((value) => (
          <button
            key={value}
            className="cell"
            onClick={() => handleClick(value)}
          >
            <b>{board[value]}</b>
          </button>
        ))}
      </div>
      <div className="row">
        {[3, 4, 5].map((value) => (
          <button
            key={value}
            className="cell"
            onClick={() => handleClick(value)}
          >
            <b>{board[value]}</b>
          </button>
        ))}
      </div>
      <div className="row">
        {[6, 7, 8].map((value) => (
          <button
            key={value}
            className="cell"
            onClick={() => handleClick(value)}
          >
            <b>{board[value]}</b>
          </button>
        ))}
      </div>
    </div>
  );
}
