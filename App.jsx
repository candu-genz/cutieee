import { useState } from "react";
import "./App.css";

const steps = [
  {
    text: "Hey beautiful 💖",
    gif: "https://media.giphy.com/media/JIX9t2j0ZTN9S/giphy.gif",
  },
  {
    text: "Can I ask you something? 🥺",
    gif: "https://media.giphy.com/media/mlvseq9yvZhba/giphy.gif",
  },
  {
    text: "Do you know how special you are to me? 🌸",
    gif: "https://media.giphy.com/media/MDJ9IbxxvDUQM/giphy.gif",
  },
  {
    text: "You make my world brighter ✨",
    gif: "https://media.giphy.com/media/26BRuo6sLetdllPAQ/giphy.gif",
  },
  {
    text: "No matter what happens...",
    gif: "https://media.giphy.com/media/5GoVLqeAOo6PK/giphy.gif",
  },
  {
    text: "I will always be there for you ❤️",
    gif: "https://media.giphy.com/media/l4FGpPki5v2Bcd6Ss/giphy.gif",
  },
  {
    text: "Click smile for a surprise 😊",
    gif: "https://media.giphy.com/media/JIX9t2j0ZTN9S/giphy.gif",
    smile: true,
  }
];

function App() {
  const [index, setIndex] = useState(0);
  const [celebrate, setCelebrate] = useState(false);

  const next = () => {
    if (index < steps.length - 1) {
      setIndex(index + 1);
    }
  };

  return (
    <div className={`container ${celebrate ? "celebrate" : ""}`}>

      {celebrate && (
        <div className="hearts">
          {Array.from({ length: 40 }).map((_, i) => (
            <span key={i}>💖</span>
          ))}
        </div>
      )}

      <div className="card fade">

        <img
          src={steps[index].gif}
          alt="cute"
          className="gif"
        />

        <h2>{steps[index].text}</h2>

        {!steps[index].smile ? (
          <button onClick={next}>Next 💗</button>
        ) : (
          <button onClick={() => setCelebrate(true)}>
            Smile 😊
          </button>
        )}

      </div>

    </div>
  );
}

export default App;
