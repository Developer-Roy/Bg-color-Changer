import React from "react";
import { useState } from 'react'
import Bgchanger from './components/Bgchanger'

function App() {

  const [color, setColor] = useState("#000000");
  const [copied, setCopied] = useState(false);

  function getRandomColor() {
    const letters = "0123456789ABCDEF";
    let newColor = "#";

    for (let i = 0; i < 6; i++) {
      newColor += letters[Math.floor(Math.random() * 16)];
    }
    return newColor;
  }

  function handleClick() {
    const newColor = getRandomColor();
    setCopied(false);
    setColor(newColor);
  }

  function handleCopy () {
    navigator.clipboard.writeText(color);
    setCopied(true);
    setTimeout( () => setCopied(false), 2000)
  }

  return (
    <div className="w-full h-screen flex justify-center items-center transition-colors duration-300"
    style={{
      backgroundColor: color,
    }}
    >
      <div className="flex flex-col fixed bottom-40">

        <h1 className="text-gray-500">Click to Change Color</h1>

        <button
          className="p-3 rounded-xl border-none font-bold mt-2.5 cursor-pointer "
          onClick={handleClick}
          style={{
            backgroundColor: "#000",
            color: "#fff",
            border: "1px solid white"
          }}
          aria-label
        >
          Click
        </button>

        <p className="text-center mt-5 text-[18px] text-white">Color is : 
          <span className="text-red-600 font-bold">{color}</span>
          <button 
          onClick={handleCopy}
          className="px-2 py-1 rounded bg-gray-800 text-white text-sm ml-3 cursor-pointer"
          >
            copy
          </button>
          </p>

          {copied && (
            <span className="text-green-700 mt-3 text-sm text-center ">
              ✅ Copied!
            </span>
          )}
      </div>
    </div>

    // < Bgchanger />

  );
}

export default App;
