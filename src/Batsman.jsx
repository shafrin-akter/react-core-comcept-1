import { useState } from "react";
export default function Batsman() {
  const [runs, setRuns] = useState(0);
  const singleRuns = () => {
    const newRuns = runs + 1;
    setRuns(newRuns);
  };

  const fourScore = () => {
    const newScore = runs + 4;
    setRuns(newScore);
  };

  const sixSoucr = () => {
    const newSixScore = runs + 6;
    setRuns(newSixScore);
  };

  return (
    <div>
      <h3>Batsman</h3>
      <p>Score: {runs}</p>
      {runs > 50 && <p>Congras Single Score</p>}
      <button onClick={singleRuns}>Run </button>
      <button onClick={fourScore}>Four</button>
      <button onClick={sixSoucr}>Six</button>
    </div>
  );
}
