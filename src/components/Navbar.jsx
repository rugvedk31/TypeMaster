import React from "react";

const Navbar = ({ theme, setTheme, setMaxTime, setDifficulty }) => {
  return (
    <div className="navbar">
      <div className="logo"><h1>TypeMaster</h1></div>
      <div className="options">
        <select onChange={(e) => setMaxTime(Number(e.target.value))}>
          <option hidden>Select Timer</option>
          <option value="30">30 Second Test</option>
          <option value="60">1 Minute Test</option>
          <option value="120">2 Minute Test</option>
        </select>

        <select onChange={(e) => setDifficulty(e.target.value)}>
          <option hidden>Select difficulty</option>
          <option value="easy">Easy Text</option>
          <option value="medium">Medium Text</option>
          <option value="hard">Hard Text</option>
        </select>

        <select value={theme} onChange={(e) => setTheme(e.target.value)}>
          <option value="light">☀️</option>
          <option value="dark">🌙</option>
        </select>
      </div>
    </div>
  );
};

export default Navbar;
