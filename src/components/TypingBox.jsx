import React, { useState, useEffect, useRef } from "react";
import { easyParagraph, mediumParagraph, hardParagraph } from "../data/paragraphs";

const TypingBox = ({ difficulty, maxTime, isPaused, setResults }) => {
  const [paragraph, setParagraph] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [timeLeft, setTimeLeft] = useState(maxTime);
  const [isRunning, setIsRunning] = useState(false);

  const inputRef = useRef(null);

  // Load new paragraph when difficulty/time changes
  useEffect(() => {
    let pool =
      difficulty === "easy"
        ? easyParagraph
        : difficulty === "medium"
        ? mediumParagraph
        : hardParagraph;

    setParagraph(pool[Math.floor(Math.random() * pool.length)]);
    setCurrentIndex(0);
    setMistakes(0);
    setTimeLeft(maxTime);
    setIsRunning(false);
  }, [difficulty, maxTime]);

  // Timer effect
  useEffect(() => {
    let timer;
    if (isRunning && !isPaused && timeLeft > 0) {
      timer = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    }
    return () => clearInterval(timer);
  }, [isRunning, isPaused, timeLeft]);

  // Calculate results when time ends
  useEffect(() => {
    if (timeLeft === 0) {
      finishTest();
    }
  }, [timeLeft]);

  const handleKeyPress = (e) => {
    if (!isRunning) setIsRunning(true);

    const currentChar = paragraph[currentIndex];

    if (e.key === currentChar) {
      setCurrentIndex((i) => i + 1);
    } else {
      setMistakes((m) => m + 1);
    }

    if (currentIndex + 1 === paragraph.length) {
      finishTest();
    }
  };

  const finishTest = () => {
    setIsRunning(false);
    const timeSpent = maxTime - timeLeft;
    const wpm = Math.round(((currentIndex / 5) / (timeSpent / 60)) || 0);
    const cpm = Math.round((currentIndex / (timeSpent / 60)) || 0);
    const accuracy = Math.round(((currentIndex - mistakes) / currentIndex) * 100) || 0;

    setResults({
      time: maxTime,
      mistakes,
      wpm,
      cpm,
      accuracy
    });
  };

  return (
    <div className="content_box">
      <div className="typing_text">
        <p>
          {paragraph.split("").map((ch, i) => {
            let className = "";
            if (i < currentIndex) className = "correct";
            if (i === currentIndex) className = "current";
            return (
              <span key={i} className={className}>
                {ch}
              </span>
            );
          })}
        </p>
      </div>

      <input
        ref={inputRef}
        type="text"
        className="input-field"
        onKeyDown={handleKeyPress}
        autoFocus
      />

      <div className="time">⏱ {timeLeft}s</div>
    </div>
  );
};

export default TypingBox;
