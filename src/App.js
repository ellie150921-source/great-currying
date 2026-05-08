import React, { useState } from "react";
import "./styles.css";

const initialWords = [
  { id: 1, text: "春天", matchId: "spring", color: "#FFB3BA" },
  { id: 2, text: "Spring", matchId: "spring", color: "#BAE1FF" },
  { id: 3, text: "太阳", matchId: "sun", color: "#FFDFBA" },
  { id: 4, text: "Sun", matchId: "sun", color: "#E1D5E7" },
  { id: 5, text: "月亮", matchId: "moon", color: "#FFF2CC" },
  { id: 6, text: "Moon", matchId: "moon", color: "#D5E8D4" },
  { id: 7, text: "奔跑", matchId: "run", color: "#DAE8FC" },
  { id: 8, text: "Run", matchId: "run", color: "#F8CECC" },
];

const shuffleArray = (array) => [...array].sort(() => Math.random() - 0.5);

export default function App() {
  const [wordPairs, setWordPairs] = useState(shuffleArray(initialWords));
  const [selectedCards, setSelectedCards] = useState([]);
  const [eliminatedPairIds, setEliminatedPairIds] = useState([]);

  const handleRestart = () => {
    setEliminatedPairIds([]);
    setSelectedCards([]);
    setWordPairs(shuffleArray(initialWords));
  };

  const handleCardClick = (card) => {
    if (
      selectedCards.length === 2 ||
      eliminatedPairIds.includes(card.id) ||
      selectedCards.includes(card)
    ) {
      return;
    }

    const newSelection = [...selectedCards, card];
    setSelectedCards(newSelection);

    if (newSelection.length === 2) {
      if (newSelection[0].matchId === newSelection[1].matchId) {
        setTimeout(() => {
          setEliminatedPairIds((prev) => [
            ...prev,
            newSelection[0].id,
            newSelection[1].id,
          ]);
          setSelectedCards([]);
        }, 500);
      } else {
        setTimeout(() => {
          setSelectedCards([]);
        }, 800);
      }
    }
  };

  const isGameComplete =
    eliminatedPairIds.length === wordPairs.length && wordPairs.length > 0;

  return (
    <div className="app-container">
      <div className="game-board">
        {/* --- 标题与副标题区域 --- */}
        <h1 className="title">词汇消消乐</h1>
        <p className="subtitle">✨ 快来接收Ellie的游戏任务吧 ✨</p>

        <div className="grid-container">
          {wordPairs.map((card) => {
            const isEliminated = eliminatedPairIds.includes(card.id);
            const isSelected = selectedCards.includes(card);

            return (
              <div
                key={card.id}
                className={`card-block ${isEliminated ? "hidden" : ""} ${
                  isSelected ? "selected" : ""
                }`}
                onClick={() => handleCardClick(card)}
                style={{ backgroundColor: card.color }}
              >
                {!isEliminated && card.text}
              </div>
            );
          })}
        </div>

        {isGameComplete && (
          <div className="success-area">
            <div className="success-text">🎉 太棒啦！全部消除完成！ 🎉</div>
            <button className="restart-btn" onClick={handleRestart}>
              再来一局
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
