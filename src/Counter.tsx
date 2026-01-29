import { useState } from "react";

const Counter: React.FC = () => {
  const [count, setCount] = useState<number>(0);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 to-purple-700">
      <div className="bg-white/20 backdrop-blur-lg rounded-2xl p-10 shadow-xl text-center w-80">
        
        <h1 className="text-3xl font-bold text-white mb-6">
          Sanashni boshla!😊
        </h1>

        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => {if(count > 0)setCount(count - 1)}}
            className="w-12 h-12 cursor-pointer flex items-center justify-center text-2xl font-bold 
                       bg-white text-purple-700 rounded-full 
                       hover:scale-110 transition"
          >
            −
          </button>

          <span className="text-4xl font-bold text-white">
            {count}
          </span>

          <button
            onClick={() => setCount(count + 1)}
            className="w-12 cursor-pointer h-12 flex items-center justify-center text-2xl font-bold 
                       bg-white text-purple-700 rounded-full 
                       hover:scale-110 transition"
          >
            +
          </button>
        </div>

        <button
          onClick={() => setCount(0)}
          className="w-full cursor-pointer py-2 bg-white text-purple-700 
                     rounded-lg font-semibold 
                     hover:bg-purple-100 transition"
        >
          Reset
        </button>

      </div>
    </div>
  );
};

export default Counter;
