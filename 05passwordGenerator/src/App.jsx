import { useState, useCallback, useEffect, useRef } from 'react';

function App() {
  const [length, setLength] = useState(8);
  const [checkNumber, setCheckNumber] = useState(false);
  const [checkCharacter, setCheckCharacter] = useState(false);
  const [password, setPassword] = useState('');

  // use Rrf hook
  const passwordRef = useRef(null);
  
  const passwordGenerator = useCallback(() => {
    let pass = '';
    let str = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';

    if (checkNumber) str += '0123456789';
    if (checkCharacter) str += '!@#$%^&*()_+?><:{}[]';

    for (let i = 1; i <= length; i++) {
      const char = Math.floor(Math.random() * str.length);
      pass += str.charAt(char);
    }

    setPassword(pass);
  }, [length, checkNumber, checkCharacter, setPassword]);

  const copyPassword = useCallback(() => {
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0, 5); // For mobile devices
    window.navigator.clipboard.writeText(password);

  }, [password])

  useEffect(() => {
    passwordGenerator();
  }, [length, checkNumber, checkCharacter, passwordGenerator]);

  // const copyPassword = () => {
  //   navigator.clipboard.writeText(password);
  //   alert('Password copied!');
  // };

  return (
    <div className="h-screen w-full bg-black flex justify-center items-center">
  <div className="bg-gray-800 text-orange-500 shadow-md rounded-lg px-6 py-6 w-full max-w-md ml-[500px]">
    <h2 className="text-white text-center text-2xl font-semibold mb-4">
      Password Generator
    </h2>

    <div className="flex shadow rounded-lg overflow-hidden mb-4">
      <input
        type="text"
        value={password}
        className="outline-none w-full py-1 px-3 bg-white text-gray-800"
        placeholder="Password"
        readOnly
        ref={passwordRef}
      />
      <button
        onClick={copyPassword}
        className="outline-none bg-blue-700 text-white px-3 py-0.5 hover:bg-blue-800"
      >
        Copy
      </button>
    </div>

    <div className="flex flex-col gap-y-3 text-sm">
      {/* Length Slider */}
      <div className="flex items-center gap-x-2">
        <input
          type="range"
          min={6}
          max={32}
          value={length}
          onChange={(e) => setLength(Number(e.target.value))}
          className="cursor-pointer w-full"
        />
        <label className="text-orange-400">Length: {length}</label>
      </div>

      {/* Checkboxes */}
      <div className="flex justify-between items-center flex-wrap gap-x-4 text-white">
        <label className="flex items-center gap-x-2">
          <input
            type="checkbox"
            checked={checkNumber}
            onChange={() => setCheckNumber((prev) => !prev)}
          />
          Include Numbers
        </label>

        <label className="flex items-center gap-x-2">
          <input
            type="checkbox"
            checked={checkCharacter}
            onChange={() => setCheckCharacter((prev) => !prev)}
          />
          Include Special Characters
        </label>
      </div>
    </div>
  </div>
</div>

  );
}

export default App;
