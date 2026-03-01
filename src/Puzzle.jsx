import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { RefreshCw, Heart, Sparkles } from 'lucide-react';

// Images Import (Same as before)
import img1 from './assets/shweta photod/iCloud Photos/img1.JPG';
import img2 from './assets/shweta photod/iCloud Photos/img2.JPG';
import img3 from './assets/shweta photod/iCloud Photos/img3.JPG';
import img4 from './assets/shweta photod/iCloud Photos/img4.JPEG';
import img5 from './assets/shweta photod/iCloud Photos/img5.JPG';
import img6 from './assets/shweta photod/iCloud Photos/img6.JPG';
import img7 from './assets/shweta photod/iCloud Photos/img7.JPG';
import img8 from './assets/shweta photod/iCloud Photos/img8.JPG';
import img9 from './assets/shweta photod/iCloud Photos/img9.jpg';
import img10 from './assets/shweta photod/iCloud Photos/img10.JPG';
import img11 from './assets/shweta photod/iCloud Photos/img11.JPG';
import img12 from './assets/shweta photod/iCloud Photos/img12.JPG';
import img13 from './assets/shweta photod/iCloud Photos/img13.JPG';
import img14 from './assets/shweta photod/iCloud Photos/img14.JPG';
import img15 from './assets/shweta photod/iCloud Photos/img15.JPG';

const Puzzle = () => {
  const myImages = [
    img1, img2, img3, img4, img5, img6, img7, img8, img9, img10, img11, img12, img13, img14, img15
  ];

  // Helper function to shuffle tiles
  const getShuffledTiles = () => {
    let newTiles = [0, 1, 2, 3, 4, 5, 6, 7, 8];
    // Tab tak shuffle karo jab tak wo solved order mein na ho
    while (newTiles.every((t, i) => t === i)) {
      newTiles.sort(() => Math.random() - 0.5);
    }
    return newTiles;
  };

  const [currentImg, setCurrentImg] = useState(myImages[Math.floor(Math.random() * myImages.length)]);
  const [tiles, setTiles] = useState(() => getShuffledTiles()); // Refresh pe shuffle rahega
  const [isSolved, setIsSolved] = useState(false);
  const [draggedIdx, setDraggedIdx] = useState(null);
  const [hasShuffled, setHasShuffled] = useState(true); // Default true taaki first time pe solve ho

  // Solving Logic
  useEffect(() => {
    const isCorrect = tiles.every((t, i) => t === i);
    if (isCorrect && hasShuffled && !isSolved) {
      setIsSolved(true);
      confetti({ 
        particleCount: 200, 
        spread: 100, 
        origin: { y: 0.6 },
        colors: ['#ff69b4', '#ff1493', '#ffffff'] 
      });
    }
  }, [tiles, hasShuffled, isSolved]);

  const shuffleGame = () => {
    setIsSolved(false);
    setHasShuffled(true);
    
    // Random image pick
    const nextImg = myImages[Math.floor(Math.random() * myImages.length)];
    setCurrentImg(nextImg);
    
    // Shuffle tiles
    setTiles(getShuffledTiles());
  };

  const handleDragStart = (idx) => {
    if (isSolved) return;
    setDraggedIdx(idx);
  };

  const handleDragOver = (e) => {
    e.preventDefault(); 
  };

  const handleDrop = (targetIdx) => {
    if (draggedIdx === null || draggedIdx === targetIdx) return;

    const newTiles = [...tiles];
    const temp = newTiles[draggedIdx];
    newTiles[draggedIdx] = newTiles[targetIdx];
    newTiles[targetIdx] = temp;

    setTiles(newTiles);
    setDraggedIdx(null);
  };

  return (
    <div className="flex flex-col items-center justify-center gap-8 p-6 md:p-10 bg-white rounded-[3rem] shadow-2xl max-w-5xl mx-auto my-10 border-4 border-pink-100 relative">
      <div className="flex flex-col lg:flex-row items-center gap-12 w-full">
        
        {/* LEFT: Puzzle Grid */}
        <div className="relative p-4 bg-pink-50 rounded-[2.5rem] shadow-inner overflow-hidden min-h-[300px] min-w-[300px] flex items-center justify-center">
          <div className="grid grid-cols-3 gap-3">
            {tiles.map((tileValue, idx) => (
              <motion.div
                key={`${currentImg}-${idx}`}
                layout
                draggable={!isSolved}
                onDragStart={() => handleDragStart(idx)}
                onDragOver={handleDragOver}
                onDrop={() => handleDrop(idx)}
                whileHover={!isSolved ? { scale: 1.05, zIndex: 10 } : {}}
                className={`w-24 h-24 md:w-32 md:h-32 rounded-2xl cursor-grab border-2 border-white shadow-sm overflow-hidden relative z-20 
                  ${draggedIdx === idx ? 'opacity-20' : 'opacity-100'}
                  ${isSolved ? 'border-pink-400 pointer-events-none' : ''}`}
                style={{
                  backgroundImage: `url(${currentImg})`,
                  backgroundSize: '300% 300%',
                  backgroundPosition: `${(tileValue % 3) * 50}% ${Math.floor(tileValue / 3) * 50}%`,
                }}
              />
            ))}
          </div>

          {/* CONGRATS POP-UP */}
          <AnimatePresence>
            {isSolved && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-white/90 rounded-[2.5rem] flex flex-col items-center justify-center z-[100] text-center p-6 border-4 border-pink-400 backdrop-blur-md"
              >
                <motion.div 
                  animate={{ y: [0, -15, 0] }} 
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="text-7xl mb-4"
                >
                  🥰
                </motion.div>
                <h2 className="text-4xl font-black text-pink-600 italic">YOU DID IT!</h2>
                <p className="text-gray-700 mt-2 font-bold">"Everything is perfect, just like us!"</p>
                <button 
                  onClick={shuffleGame} 
                  className="mt-6 bg-pink-500 text-white px-10 py-4 rounded-full font-black shadow-xl hover:bg-pink-600 transition-all flex items-center gap-2"
                >
                  NEXT MEMORY <Sparkles size={20} />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* RIGHT: Goal & Controls */}
        <div className="flex flex-col items-center space-y-6">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2 italic underline decoration-pink-300">
              Fix Our Pic <Heart fill="#ec4899" className="text-pink-500" size={24} />
            </h2>
            <p className="text-sm text-gray-400 mt-2 italic">Drag and swap the pieces!</p>
          </div>

          <div className="relative p-2 bg-white rounded-3xl shadow-xl border-2 border-pink-100 rotate-2">
            <img src={currentImg} className="w-48 h-48 md:w-56 md:h-56 rounded-2xl object-cover" alt="goal" />
          </div>

          <button 
            onClick={shuffleGame}
            className="w-full py-4 bg-gray-900 text-white rounded-2xl font-black tracking-widest hover:bg-pink-600 transition-all shadow-xl active:scale-95 flex items-center justify-center gap-3"
          >
            {isSolved ? "PLAY AGAIN" : "SHUFFLE"} <RefreshCw size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Puzzle;