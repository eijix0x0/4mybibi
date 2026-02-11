import { createRoot } from "https://esm.sh/react-dom@18.2.0/client";
import React, { useState } from "https://esm.sh/react@18.2.0";

const NO_PHRASES = [
  "No 💔",
  "Pretty please? 🥺",
  "But we'd be so cute together! 💕",
  "One more chance, pookie?",
  "Don't break my heart :(",
  "What about a maybe?",
  "Please don't do this to me, I'm fragile",
];

function App() {
  const [noClicks, setNoClicks] = useState(0);
  const [isValentine, setIsValentine] = useState(false);
  const yesButtonSize = (noClicks * 20) + 16;

  const firstImg = "https://media1.tenor.com/m/KshIPrRS1aAAAAAd/cat-orange-cat.gif";
  const secondImg = "https://media1.tenor.com/m/y7Hp15gjtrAAAAAd/howyy.gif";

  const handleNo = () => {
    setNoClicks(prev => prev + 1);
  };

  const handleYes = () => {
    setIsValentine(true);
  };

  return React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      height: "100vh",
      fontFamily: "Arial, sans-serif",
      textAlign: "center",
      backgroundColor: "#fff5f5"
    }
  },
    !isValentine
      ? [
        React.createElement("img", { 
          key: "img1", 
          src: firstImg, 
          alt: "Cute cat asking", 
          style: { maxWidth: "300px", borderRadius: "10px" } 
        }),
        React.createElement("h1", { key: "title" }, "Will you be my Valentine? 💘"),
        React.createElement("div", { key: "buttons" },
          React.createElement("button", {
            onClick: handleYes,
            style: {
              fontSize: `${yesButtonSize}px`,
              margin: "10px",
              padding: "10px 20px",
              backgroundColor: "#4CAF50",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              transition: "all 0.3s ease"
            }
          }, "Yes"),
          React.createElement("button", {
            onClick: handleNo,
            style: {
              fontSize: "16px",
              margin: "10px",
              padding: "10px 20px",
              backgroundColor: "#f44336",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              transition: "all 0.3s ease"
            }
          }, noClicks === 0 ? "No" : NO_PHRASES[Math.min(noClicks - 1, NO_PHRASES.length - 1)])
        )
      ]
      : [
        React.createElement("img", { 
          key: "img2", 
          src: secondImg, 
          alt: "Happy cat", 
          style: { maxWidth: "300px", borderRadius: "10px" } 
        }),
        React.createElement("div", {
          key: "message",
          style: {
            fontSize: "48px",
            color: "#e91e63",
            fontWeight: "bold",
            textShadow: "2px 2px 4px rgba(0,0,0,0.1)",
            marginTop: "20px"
          }
        }, "Yay!!! 💖🎉")
      ]
  );
}

// Initialize the app when the DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  const rootElement = document.getElementById("root");
  if (rootElement) {
    const root = createRoot(rootElement);
    root.render(React.createElement(App));
  }
});