import { useState, useCallback, useEffect } from "react";
import "./App.css";

function App() {
  const [length, setLength] = useState(6);
  const [charAllow, setCharAllow] = useState(false);
  const [numberAllow, setNumberAllow] = useState(false);
  const [password, setPassword] = useState("");

  const passwordGenerator = useCallback(() => {
    let pool = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (numberAllow) pool += "0123456789";
    if (charAllow) pool += "!#$%^&*_+";

    // Secure random generation
    const array = new Uint32Array(length);
    window.crypto.getRandomValues(array);

    const generatedPassword = Array.from(
      array,
      (val) => pool[val % pool.length]
    ).join("");
    setPassword(generatedPassword);
  }, [length, charAllow, numberAllow]);

  useEffect(() => {
    passwordGenerator();
  }, [passwordGenerator]);

  const handleCopy = () => {
    if (!password) return;
    navigator.clipboard.writeText(password);
    alert("Copied!");
  };

  return (
    <>
      <div className="w-full max-w-md mx-auto bg-slate-500 text-black rounded-lg px-4 py-2 my-8">
        <h2 className="text-center text-white font-semibold text-xl mb-2">
          Password Generator
        </h2>

        <div className="flex rounded-lg overflow-hidden mb-4 my-4 items-center">
          <input
            type="text"
            className="border-black text-black bg-white w-[400px] shadow-lg rounded-lg px-5 py-2"
            value={password}
            placeholder="password"
            readOnly
          />
          <button
            onClick={handleCopy}
            className="bg-gray-700 mx-4 rounded-lg text-white px-2 py-2"
          >
            Copy
          </button>
        </div>

        <div className="flex space-x-4 items-center">
          <div className="flex items-center space-x-2">
            <input
              type="range"
              min={6}
              max={16}
              value={length}
              className="cursor-pointer"
              onChange={(e) => setLength(Number(e.target.value))}
            />
            <label>Length : {length}</label>
          </div>

          <div className="flex items-center gap-x-1">
            <input
              type="checkbox"
              checked={numberAllow}
              className="cursor-pointer"
              onChange={() => setNumberAllow((prev) => !prev)}
            />
            <label>Numbers</label>
          </div>

          <div className="flex items-center gap-x-1">
            <input
              type="checkbox"
              checked={charAllow}
              className="cursor-pointer"
              onChange={() => setCharAllow((prev) => !prev)}
            />
            <label>Characters</label>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
