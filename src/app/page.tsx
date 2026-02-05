"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import canvasConfetti from "canvas-confetti";
import { sendValentineResponse } from "./actions";

export default function Home() {
  const [yesPressed, setYesPressed] = useState(false);
  const [noLies, setNoLies] = useState(0);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [message, setMessage] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [isMessageSent, setIsMessageSent] = useState(false);

  // "No" button runs away
  const moveNoButton = () => {
    setNoLies((prev) => prev + 1);
    const x = Math.random() * (window.innerWidth - 100) - (window.innerWidth / 2 - 50); // Rough check
    const y = Math.random() * (window.innerHeight - 100) - (window.innerHeight / 2 - 50);

    // Ensure it stays somewhat on screen (simple approach)
    // Actually, framer-motion 'animate' with absolute positioning is easier if we control x/y relative to flow or screen
    // Let's use simpler fixed range for now to avoid it going off-screen completely
    const randomX = Math.floor(Math.random() * 200) - 100; // -100 to 100 adjustment
    const randomY = Math.floor(Math.random() * 200) - 100;

    setPosition({ x: randomX * (noLies % 2 === 0 ? 1 : 2), y: randomY * 2 });
  };

  // More robust random position for absolute element
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });
  useEffect(() => {
    setWindowSize({ width: window.innerWidth, height: window.innerHeight });
  }, []);

  const handleNoInteraction = () => {
    if (windowSize.width === 0) return;

    // Calculate safe boundaries (padding 50px)
    const newX = Math.random() * (windowSize.width - 150);
    const newY = Math.random() * (windowSize.height - 150);

    // We'll use absolute positioning for the 'evading' state
    // But initially it's static. Let's make it fixed once it moves.
    setPosition({ x: newX, y: newY });
    setNoLies(n => n + 1);
  };

  const handleYesClick = () => {
    setYesPressed(true);
    canvasConfetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#be185d', '#fda4af', '#ffffff']
    });
  };

  const handleSendMessage = async () => {
    if (!message.trim()) return;
    setIsSending(true);

    const result = await sendValentineResponse(message);

    setIsSending(false);

    if (result.success) {
      setIsMessageSent(true);
    } else {
      alert("Oops! Failed to send. Check the console or your webhook settings.");
      console.error("Sending failed:", result.error);
    }
  };

  // Phrases that appear on the No button before it moves
  const noPhrases = [
    "No",
    "Are you sure?",
    "Really sure?",
    "Think again!",
    "Last chance!",
    "Surely not?",
    "You might regret this!",
    "Give it another thought!",
    "Are you absolutely certain?",
    "This could be a mistake!",
    "Have a heart!",
    "Don't be so cold!",
    "Change of heart?",
    "Wouldn't you reconsider?",
    "Is that your final answer?",
    "You're breaking my heart ;(",
  ];

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 text-center">
      {yesPressed ? (
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center gap-6"
        >
          {/* Success Image */}
          <img
            src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExbW5lenZyZHI5OXM2eW95b3pmMG40cDQ1eXl3Z25lcXJnMVJwYnz4L2c/26BRv0ThflsKCqGLK/giphy.gif"
            alt="Bear Kisses"
            className="w-64 h-64 object-cover rounded-lg shadow-xl"
          />
          <h1 className="text-4xl md:text-6xl font-bold text-pink-600 drop-shadow-sm">
            Yay!!! I knew it! ❤️
          </h1>
          <p className="text-xl text-pink-800 mt-4 max-w-md">
            I love you so much! Happy Valentine's Day!
          </p>

          {/* Message Input Section */}
          {!isMessageSent ? (
            <div className="flex flex-col gap-4 w-full max-w-sm mt-6 p-4 bg-white/50 rounded-lg shadow-sm border border-pink-200">
              <h3 className="text-lg font-semibold text-pink-700">Write me a message? 🥺</h3>
              <textarea
                className="w-full p-3 rounded-md border border-pink-300 focus:outline-none focus:ring-2 focus:ring-pink-500 text-pink-800"
                rows={3}
                placeholder="Type something sweet here..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
              <button
                onClick={handleSendMessage}
                disabled={isSending || !message.trim()}
                className="bg-pink-500 hover:bg-pink-600 text-white font-bold py-2 px-4 rounded-full transition-colors disabled:opacity-50"
              >
                {isSending ? "Sending..." : "Send Message 💌"}
              </button>
            </div>
          ) : (
            <div className="mt-6 p-4 bg-green-100 rounded-lg text-green-800 border border-green-200">
              Message sent! I'll read it soon! 😘
            </div>
          )}

        </motion.div>
      ) : (
        <div className="flex flex-col items-center gap-8 relative w-full h-full max-w-2xl">
          <motion.img
            src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExbW5lenZyZHI5OXM2eW95b3pmMG40cDQ1eXl3Z25lcXJnMVJwYnz4L2c/26BRv0ThflsKCqGLK/giphy.gif" // Different cute gif for asking? Or same for now. Let's use a "Please" one.
            // Placeholder "Please" bear
            srcSet="https://media.tenor.com/fOP3s3Z6sQ0AAAAi/bear-waving.gif"
            alt="Cute bear asking"
            className="w-48 h-48 md:w-64 md:h-64 object-contain"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
          />

          <h1 className="text-4xl md:text-6xl font-bold text-pink-600 drop-shadow-sm px-4">
            Will you be my Valentine?
          </h1>

          <div className="flex items-center gap-6 mt-8">
            {/* YES BUTTON */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleYesClick}
              className="px-8 py-4 bg-green-500 hover:bg-green-600 text-white text-2xl font-bold rounded-full shadow-lg transition-colors z-10"
              style={{ fontSize: `${Math.min(24 + noLies * 2, 72)}px` }} // Browsers might cap this but it grows
            >
              Yes
            </motion.button>

            {/* NO BUTTON */}
            <motion.button
              data-no-button
              onMouseEnter={handleNoInteraction}
              onTouchStart={handleNoInteraction}
              onClick={handleNoInteraction}
              whileHover={{ scale: 1.1 }} // Animation might conflict with jump, but okay
              className="px-8 py-4 bg-red-500 hover:bg-red-600 text-white text-2xl font-bold rounded-full shadow-lg transition-all absolute md:static"
              style={
                noLies === 0
                  ? {}
                  : {
                    position: 'fixed',
                    left: `${position.x}px`,
                    top: `${position.y}px`,
                    zIndex: 50
                  }
              }
              animate={noLies > 0 ? { x: 0, y: 0 } : {}}
            >
              {noPhrases[Math.min(noLies, noPhrases.length - 1)]}
            </motion.button>
          </div>
        </div>
      )}
    </div>
  );
}
