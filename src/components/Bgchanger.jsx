import React, { useState } from 'react'

function Bgchanger() {

    const [color, setColor] = useState("#000000");
  const [copied, setCopied] = useState(false);

  // Function to generate random hex color
  function getRandomColor() {
    const letters = "0123456789ABCDEF";
    let newColor = "#";
    for (let i = 0; i < 6; i++) {
      newColor += letters[Math.floor(Math.random() * 16)];
    }
    return newColor;
  }

  // Handle button click → change color
  function handleClick() {
    const newColor = getRandomColor();
    setColor(newColor);
    setCopied(false); // reset copy message
  }

  // Handle copy to clipboard
  function handleCopy() {
    navigator.clipboard.writeText(color);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000); // reset after 2s
  }

  return (
     <div
      className="w-full h-screen flex justify-center items-center"
      style={{ backgroundColor: color, transition: "background-color 300ms" }}
    >
      <div className="flex flex-col fixed bottom-40 items-center">
        <h1 className="text-gray-500">Click to Change Color</h1>

        <button
          onClick={handleClick}
          className="p-3 rounded-xl font-bold mt-2.5 cursor-pointer"
          style={{ backgroundColor: "#000", color: "#fff" }}
        >
          Change Color
        </button>

        <p className="text-center mt-5 text-[18px] flex items-center gap-3">
          Color is : <span className="font-bold">{color}</span>
          <button
            onClick={handleCopy}
            className="px-2 py-1 rounded bg-gray-800 text-white text-sm"
          >
            Copy
          </button>
        </p>

        {copied && (
          <span className="text-green-600 mt-2 text-sm">✅ Copied!</span>
        )}
      </div>
    </div>
  )
}

export default Bgchanger