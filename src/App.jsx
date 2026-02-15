import './App.css';
import { useState } from 'react';

// Move this OUTSIDE the component so it's a stable constant
const initialCards = [
  { question: "Start!", answer: "Press the arrow to begin", difficulty: "start" },
  { 
    question: "What is the capital of France?", 
    answer: "Paris", 
    difficulty: "easy", 
    image: "https://choosewhere.com/public/images/fQpK5xb/945_630/shutterstock_710380270.webp" 
  },
  { question: "Which planet is known as the Red Planet?", answer: "Mars", difficulty: "easy" },
  { question: "What is the largest ocean on Earth?", answer: "Pacific Ocean", difficulty: "medium" },
  { question: "Who painted the Mona Lisa?", answer: "Leonardo da Vinci", difficulty: "medium" },
  { question: "What is the hardest natural substance?", answer: "Diamond", difficulty: "hard" },
  { question: "How many continents are there?", answer: "7", difficulty: "easy" },
  { question: "What is the symbol for Gold?", answer: "Au", difficulty: "hard" },
  { question: "What is the capital of Japan?", answer: "Tokyo", difficulty: "easy" },
  { question: "Which gas do plants absorb?", answer: "Carbon Dioxide", difficulty: "medium" },
];

const App = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentDeck, setCurrentDeck] = useState(initialCards);
  const [isFlipped, setIsFlipped] = useState(false);
  const [userGuess, setUserGuess] = useState("");
  const [feedback, setFeedback] = useState("");
  const [currentStreak, setCurrentStreak] = useState(0);
  const [longestStreak, setLongestStreak] = useState(0);
  const [masteredCards, setMasteredCards] = useState([]);

  // SAFE SHUFFLE: Logic is inside the setter
  const handleShuffle = () => {
    setCurrentDeck((prevDeck) => {
      const shuffled = [...prevDeck];
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
      return shuffled;
    });
    // Reset view to the first card of the new shuffled deck
    resetForNewCard(0);
  };

  const handleMasterCard = () => {
    if (currentDeck.length === 0) return;
    const cardToMaster = currentDeck[currentIndex];
    if (cardToMaster.difficulty === "start") return;

    setMasteredCards([...masteredCards, cardToMaster]);
    const newDeck = currentDeck.filter((_, index) => index !== currentIndex);
    setCurrentDeck(newDeck);

    if (currentIndex >= newDeck.length && newDeck.length > 0) {
      resetForNewCard(newDeck.length - 1);
    } else {
      resetForNewCard(currentIndex);
    }
  };

  const handleCheckAnswer = (e) => {
    e.preventDefault();
    if (currentDeck.length === 0) return;
    
    const correctAnswer = currentDeck[currentIndex].answer.toLowerCase().trim();
    const currentGuess = userGuess.toLowerCase().trim();

    if (currentGuess === correctAnswer) {
      setFeedback("correct");
      const newStreak = currentStreak + 1;
      setCurrentStreak(newStreak);
      if (newStreak > longestStreak) setLongestStreak(newStreak);
    } else {
      setFeedback("wrong");
      setCurrentStreak(0);
    }
  };

  const resetForNewCard = (index) => {
    setCurrentIndex(index);
    setIsFlipped(false);
    setUserGuess("");
    setFeedback("");
  };

  const handleNextCard = () => {
    if (currentIndex < currentDeck.length - 1) {
      resetForNewCard(currentIndex + 1);
    }
  };

  const handlePrevCard = () => {
    if (currentIndex > 0) {
      resetForNewCard(currentIndex - 1);
    }
  };

  return (
    <div className="App">
      <div className="header">
        <h1>The Ultimate Trivia Challenge!</h1>
        <h3>Test your general knowledge with these flashcards.</h3>
        <h5>Cards remaining: {currentDeck.length} | Mastered: {masteredCards.length}</h5>
        
        <div className="streak-container">
          <p>Current Streak: {currentStreak} | Longest Streak: {longestStreak}</p>
        </div>
      </div>

      {currentDeck.length > 0 ? (
        <>
          <div className="card-container">
            <div 
              className={`card ${isFlipped ? 'back' : 'front'} ${currentDeck[currentIndex].difficulty}`} 
              onClick={() => setIsFlipped(!isFlipped)}
            >
              {isFlipped ? (
                <p>{currentDeck[currentIndex].answer}</p>
              ) : (
                <div className="card-content">
                  <p>{currentDeck[currentIndex].question}</p>
                  {currentDeck[currentIndex].image && (
                    <img src={currentDeck[currentIndex].image} alt="hint" className="card-image" />
                  )}
                </div>
              )}
            </div>
          </div>

          <form className="guess-container" onSubmit={handleCheckAnswer}>
            <input 
              type="text" 
              placeholder="Guess the answer..."
              value={userGuess}
              onChange={(e) => setUserGuess(e.target.value)}
              className={`guess-input ${feedback}`}
            />
            <button type="submit" className="submit-button">Submit Guess</button>
            <button type="button" className="master-button" onClick={handleMasterCard}>Mark as Mastered</button>
          </form>

          <div className="navigation">
            <button className="nav-button" onClick={handlePrevCard} disabled={currentIndex === 0}>⭠</button>
            <button className="nav-button" onClick={handleNextCard} disabled={currentIndex === currentDeck.length - 1}>⭢</button>
            <button type="button" className="nav-button shuffle" onClick={handleShuffle}>🔀 Shuffle</button>
          </div>
        </>
      ) : (
        <div className="winner-message">
          <h2>🎉 You've mastered all the cards! 🎉</h2>
          <button className="nav-button" onClick={() => window.location.reload()}>Restart Game</button>
        </div>
      )}
    </div>
  );
}

export default App;