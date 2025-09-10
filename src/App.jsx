import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import TypingBox from "./components/TypingBox";
import Results from "./components/Results";
import Buttons from "./components/Buttons";
import Footer from "./components/Footer";
import "./assets/style.css";

function App() {
  const [theme, setTheme] = useState("light");
  const [difficulty, setDifficulty] = useState("easy");
  const [maxTime, setMaxTime] = useState(60);
  const [isPaused, setIsPaused] = useState(false);
  const [results, setResults] = useState(null);

  useEffect(() => {
    document.body.classList.toggle("dark", theme === "dark");
  }, [theme]);

  const resetTest = () => {
    setResults(null);
    setIsPaused(false);
  };

  return (
    <div>
      <Navbar
        theme={theme}
        setTheme={setTheme}
        maxTime={maxTime}
        setMaxTime={setMaxTime}
        difficulty={difficulty}
        setDifficulty={setDifficulty}
      />

      <div className="wrapper">
        <h1 className="main_heading">TypeMaster</h1>

        {!results ? (
          <TypingBox
            difficulty={difficulty}
            maxTime={maxTime}
            isPaused={isPaused}
            setResults={setResults}
          />
        ) : (
          <Results results={results} />
        )}

        <Buttons isPaused={isPaused} setIsPaused={setIsPaused} resetTest={resetTest} />
      </div>
      <Footer />
    </div>
  );
}

export default App;
