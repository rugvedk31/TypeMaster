import React from "react";

const Buttons = ({ isPaused, setIsPaused, resetTest }) => {
  return (
    <div className="buttons">
      <button onClick={() => setIsPaused(!isPaused)}>
        {isPaused ? "Resume" : "Pause"}
      </button>
      <button onClick={resetTest}>Try Again</button>
    </div>
  );
};

export default Buttons;
