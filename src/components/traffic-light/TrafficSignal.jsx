import { useEffect, useState } from "react";
import "./traffic-signal.css";

export default function TrafficSignal() {
  const [activeColor, setActiveColor] = useState("");
  const [isRunning, setIsRunning] = useState(false);
  const [counter, setCounter] = useState(0);

  const lightSequence = [
    { color: "red", duration: 5 },
    { color: "yellow", duration: 2 },
    { color: "green", duration: 5 },
  ];
  const seq = [0, 2, 1];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentSeq, setCurrentSeq] = useState();

  useEffect(() => {
    let intervalId;
    let timerId;

    if (isRunning) {
      const current = currentSeq || lightSequence[currentIndex];
      setCurrentSeq(current);

      const { color, duration } = current;
      setActiveColor(color);
      setCounter(duration);

      //counter logic
      let countdown = duration;
      intervalId = setInterval(() => {
        countdown--;
        setCounter(countdown);
        if (counter == 0) {
          clearInterval(intervalId);
        }
      }, 1000);

      //to set next currentIdx
      timerId = setTimeout(() => {
        let nextIdx = currentIndex == 2 ? 0 : seq[currentIndex + 1]; //for currentseq
        setCurrentIndex(currentIndex == 2 ? 0 : currentIndex + 1);
        setCurrentSeq(lightSequence[nextIdx]);
      }, duration * 1000);
    }

    return () => {
      clearInterval(intervalId);
      clearTimeout(timerId);
    };
  }, [isRunning, currentIndex]);

  const handleClick = (e) => {
    const { name } = e.target;

    if (name === "start") {
      setIsRunning(true);
    } else if (name === "stop") {
      setIsRunning(false);
      setCurrentSeq({ ...currentSeq, duration: counter }); //Imp
    } else if (name === "reset") {
      setIsRunning(false);
      setCounter(0);
      setCurrentIndex(0);
      setActiveColor("");
      setCurrentSeq(undefined);
    }
  };

  return (
    <div className="container">
      <div className="title">
        <h1>Traffic Signal Simulation</h1>
      </div>
      <div className="signal">
        {lightSequence.map((light, idx) => (
          <div
            key={light.color}
            className="light"
            style={{
              backgroundColor:
                activeColor === light.color ? light.color : "black",
            }}
          ></div>
        ))}
        {/* <div className="light" style={{ backgroundColor: "red" }}></div>
        <div className="light" style={{ backgroundColor: "yellow" }}></div>
        <div className="light" style={{ backgroundColor: "green" }}></div> */}
      </div>
      <div className="btn">
        <button name="start" onClick={handleClick}>
          Start
        </button>
        <button name="stop" onClick={handleClick}>
          Stop
        </button>
        <button name="reset" onClick={handleClick}>
          Reset
        </button>
      </div>
      <div className="info">
        Active : {activeColor} {counter ? `  (${counter}sec remaining)` : ""}
      </div>
    </div>
  );
}
