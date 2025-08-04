import React, { useState } from 'react';
import './index.css';

const quotes = [
  "Success is not final, failure is not fatal, It is the courage to continue that counts.",
  "Don't watch the clock; do what it does. Keep going.",
  "The future depends on what you do today.",
  "The only way to do great work is to love what you do.",
  "Believe you can and you're halfway there."
];

function App() {
  const [quote, setQuote] = useState(quotes[0]);

  function getNewQuote(){
    const randomIndex = Math.floor(Math.random() * quotes.length);
    setQuote(quotes[randomIndex]);
  };

  return (
    <div className="container">
      <h1>Quote Generator</h1>
      <p className="quote">"{quote}"</p>
      <button onClick={getNewQuote}>New Quote</button>
    </div>
  );
}

export default App;
