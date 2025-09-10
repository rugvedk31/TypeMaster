import React from "react";

const Results = ({ results }) => {
  return (
    <div className="result_details">
      <p>⏳ Time: {results.time}s</p>
      <p>❌ Mistakes: {results.mistakes}</p>
      <p>⚡ WPM: {results.wpm}</p>
      <p>⌨️ CPM: {results.cpm}</p>
      <p>🎯 Accuracy: {results.accuracy}%</p>
    </div>
  );
};

export default Results;
