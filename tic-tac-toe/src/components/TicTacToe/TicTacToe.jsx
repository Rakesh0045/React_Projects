import React, { useRef, useState } from 'react';
import './TicTacToe.css';
import circle_icon from '../assets/circle.png';
import cross_icon from '../assets/cross.png';

export default function TicTacToe() {
  const [data, setData] = useState(["", "", "", "", "", "", "", "", ""]);
  const [count, setCount] = useState(0);
  const [lock, setLock] = useState(false);
  const [winnerTitle, setWinnerTitle] = useState("Tic Tac Toe Game In React");

  const titleRef = useRef(null);

  let box1 = useRef(null);
  let box2 = useRef(null);
  let box3 = useRef(null);
  let box4 = useRef(null);
  let box5 = useRef(null);
  let box6 = useRef(null);
  let box7 = useRef(null);
  let box8 = useRef(null);
  let box9 = useRef(null);

  const box_array = [box1, box2, box3, box4, box5, box6, box7, box8, box9];

  const toggle = (num) => {
    if (lock || data[num] !== "") return;

    const newData = [...data];
    newData[num] = count % 2 === 0 ? "x" : "o";
    setData(newData);
    setCount(count + 1);
    checkWin(newData);
  };

  const resetGame = () => {
    setData(["", "", "", "", "", "", "", "", ""]);
    setCount(0);
    setLock(false);
    setWinnerTitle("Tic Tac Toe Game In React");
  };

  const checkWin = (board) => {
    const winPatterns = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6]
    ];

    for (let [a, b, c] of winPatterns) {
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        won(board[a]);
        return;
      }
    }

    if (!board.includes("") && !lock) {
      setLock(true);
      setWinnerTitle("It's a Draw!");
    }
  };

  const won = (winner) => {
    setLock(true);
    if (winner === "x") {
      setWinnerTitle(
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "10px" }}>
          <span>Congratulations! Player X Won</span>
        </div>
      );
    } else {
      setWinnerTitle(
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "10px" }}>
          <span>Congratulations! Player O Won</span>
        </div>
      );
    }
  };

  return (
    <div className='container'>
      <h1 className='title' ref={titleRef}>{winnerTitle}</h1>
      <div className='board'>
        <div className="row1">
          <div className="boxes" ref={box1} onClick={() => toggle(0)}>
            {data[0] === "x" && <img src={cross_icon} alt="X" />}
            {data[0] === "o" && <img src={circle_icon} alt="O" />}
          </div>
          <div className="boxes" ref={box2} onClick={() => toggle(1)}>
            {data[1] === "x" && <img src={cross_icon} alt="X" />}
            {data[1] === "o" && <img src={circle_icon} alt="O" />}
          </div>
          <div className="boxes" ref={box3} onClick={() => toggle(2)}>
            {data[2] === "x" && <img src={cross_icon} alt="X" />}
            {data[2] === "o" && <img src={circle_icon} alt="O" />}
          </div>
        </div>
        <div className="row2">
          <div className="boxes" ref={box4} onClick={() => toggle(3)}>
            {data[3] === "x" && <img src={cross_icon} alt="X" />}
            {data[3] === "o" && <img src={circle_icon} alt="O" />}
          </div>
          <div className="boxes" ref={box5} onClick={() => toggle(4)}>
            {data[4] === "x" && <img src={cross_icon} alt="X" />}
            {data[4] === "o" && <img src={circle_icon} alt="O" />}
          </div>
          <div className="boxes" ref={box6} onClick={() => toggle(5)}>
            {data[5] === "x" && <img src={cross_icon} alt="X" />}
            {data[5] === "o" && <img src={circle_icon} alt="O" />}
          </div>
        </div>
        <div className="row3">
          <div className="boxes" ref={box7} onClick={() => toggle(6)}>
            {data[6] === "x" && <img src={cross_icon} alt="X" />}
            {data[6] === "o" && <img src={circle_icon} alt="O" />}
          </div>
          <div className="boxes" ref={box8} onClick={() => toggle(7)}>
            {data[7] === "x" && <img src={cross_icon} alt="X" />}
            {data[7] === "o" && <img src={circle_icon} alt="O" />}
          </div>
          <div className="boxes" ref={box9} onClick={() => toggle(8)}>
            {data[8] === "x" && <img src={cross_icon} alt="X" />}
            {data[8] === "o" && <img src={circle_icon} alt="O" />}
          </div>
        </div>
      </div>
      <button className='reset' onClick={resetGame}>Reset</button>
    </div>
  );
}
