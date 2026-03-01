import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart, Music, Image as ImageIcon, Gamepad2, Play, Pause, SkipBack, SkipForward } from 'lucide-react';
import Puzzle from './Puzzle';

// Assets Imports
import bdaybackground from './assets/shweta photod/iCloud Photos/bdaybackground.jpg';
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

// Component for Floating Hearts on Gallery Hover
const HeartPop = ({ id, delay }) => {
  const randomX = Math.random() * 120 - 60;
  const randomY = Math.random() * -100 - 40;
  return (
    <motion.span
      key={id}
      initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
      animate={{ 
        opacity: [0, 1, 0],
        scale: [0, 1.5, 1.2],
        x: randomX, 
        y: randomY, 
        rotate: Math.random() * 50 
      }}
      transition={{ duration: 1, ease: "easeOut", delay: delay, repeat: Infinity }}
      className="absolute pointer-events-none z-[100] text-2xl"
      style={{ left: '45%', top: '40%' }}
    >
      ❤️
    </motion.span>
  );
};

const sectionVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.8, staggerChildren: 0.2 } 
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const App = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hoveredId, setHoveredId] = useState(null);
  const [hearts, setHearts] = useState([]);
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [progress, setProgress] = useState(0); 
  const audioRef = useRef(null);

  const playlist = [
    { title: "Tum Se Hi", artist: "Mohit Chauhan", src: "/music/tum-se-hi.mp3" },
    { title: "Kesariya", artist: "Arijit Singh", src: "/music/Kesariya.mp3" },
    { title: "Raataan Lambiyan", artist: "Jubin Nautiyal", src: "/music/raataan-lambiyan.mp3" },
    { title: "Agar Tum Saath Ho", artist: "Alka Yagnik", src: "/music/agar-tum-saath-ho.mp3" },
    { title: "Tera Ban Jaunga", artist: "Akhil Sachdeva", src: "/music/tera-ban-jaunga.mp3" },
    { title: "Pee Loon", artist: "Pritam, Tulsi Kumar", src: "/music/pee-loon.mp3" },
    { title: "Raabta", artist: "Arijit Singh", src: "/music/raabta.mp3" },
    { title: "Shayad", artist: "Pritam, Arijit Singh", src: "/music/shayad.mp3" },
    { title: "Mast Magan", artist: "Arijit Singh", src: "/music/mast-magan.mp3" },
    { title: "Jaane Ye Kya Hua", artist: "Shankar-Ehsaan-Loy, KK", src: "/music/jaane-ye-kya-hua.mp3" },
  ];

  const galleryImages = [
    { id: 1, url: img1, caption: "Our First Date ❤️" },
    { id: 2, url: img2, caption: "That Cute Smile" },
    { id: 3, url: img3, caption: "Beach Day Vibes" },
    { id: 4, url: img4, caption: "Sunset Magic" },
    { id: 5, url: img5, caption: "Together Forever" },
    { id: 6, url: img6, caption: "Sweet Moments" },
    { id: 7, url: img7, caption: "Best Birthday" },
    { id: 8, url: img8, caption: "Laughing Out Loud" },
    { id: 9, url: img9, caption: "Evening Walk" },
    { id: 10, url: img10, caption: "Candlelight Dinner" },
    { id: 11, url: img11, caption: "Special Dinner" },
    { id: 12, url: img12, caption: "Travel Diary" },
    { id: 13, url: img13, caption: "Miss You" },
    { id: 14, url: img14, caption: "Stay Blessed" },
    { id: 15, url: img15, caption: "My Happiness" },
  ];

  // Effect to handle song switching and playback
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.load();
      if (isPlaying) {
        setTimeout(() => {
          audioRef.current.play().catch(() => setIsPlaying(false));
        }, 150);
      }
    }
  }, [currentSongIndex]);

  // Handle Play/Pause Toggle
  useEffect(() => {
    if (isPlaying) {
      audioRef.current.play().catch(() => setIsPlaying(false));
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const { currentTime, duration } = audioRef.current;
      if (duration) setProgress((currentTime / duration) * 100);
    }
  };

  const handleSeek = (e) => {
    const seekTime = (e.target.value / 100) * audioRef.current.duration;
    audioRef.current.currentTime = seekTime;
    setProgress(e.target.value);
  };

  const togglePlay = () => setIsPlaying(!isPlaying);
  
  const nextSong = () => {
    setCurrentSongIndex((prev) => (prev + 1) % playlist.length);
    setIsPlaying(true); 
    setProgress(0);
  };

  const prevSong = () => {
    setCurrentSongIndex((prev) => (prev - 1 + playlist.length) % playlist.length);
    setIsPlaying(true); 
    setProgress(0);
  };

  const handleSurprise = () => {
    confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });
  };

  const triggerHearts = (id) => {
    setHoveredId(id);
    const newHearts = Array.from({ length: 6 }).map((_, index) => ({ id: Date.now() + Math.random(), delay: index * 0.15 }));
    setHearts(newHearts);
  };

  return (
    <div className="min-h-screen bg-[#fff5f8] text-gray-800 scroll-smooth overflow-x-hidden font-sans">
      
      {/* --- NAVIGATION --- */}
      <nav className="fixed top-0 w-full z-50 flex justify-between items-center px-4 md:px-8 py-4 bg-white/20 backdrop-blur-lg border-b border-white/30 shadow-sm">
        <div className="text-pink-500 font-bold text-lg md:text-xl flex items-center gap-2">
          <Heart fill="#ec4899" size={20} /> Birthday Bash
        </div>
        <div className="hidden sm:flex gap-4 md:gap-8 font-medium text-gray-600 text-sm md:text-base">
          <a href="#home" className="hover:text-pink-500 transition">Home</a>
          <a href="#gallery" className="hover:text-pink-500 transition">Gallery</a>
          <a href="#music" className="hover:text-pink-500 transition">Music</a>
          <a href="#game" className="hover:text-pink-500 transition">Puzzle</a>
        </div>
      </nav>

      {/* --- HOME SECTION --- */}
      <section id="home" className="h-screen flex flex-col items-center justify-center text-center px-6 relative"
        style={{ backgroundImage: `url(${bdaybackground})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="absolute inset-0 bg-black/30 backdrop-blur-[1px]"></div>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: false }} variants={sectionVariants} className="relative z-10">
          <motion.img variants={itemVariants} src="https://cdn-icons-png.flaticon.com/512/3132/3132693.png" className="w-24 md:w-40 mx-auto mb-6 drop-shadow-2xl" />
          <motion.h1 variants={itemVariants} className="text-4xl md:text-7xl font-extrabold mb-6 tracking-tight text-white drop-shadow-lg">
            Happy Birthday, <br />
            <span className="text-pink-400 underline decoration-wavy">Baby!</span>
          </motion.h1>
          <motion.button variants={itemVariants} onClick={handleSurprise} className="bg-pink-500 hover:bg-pink-600 text-white px-8 md:px-10 py-3 md:py-4 rounded-full font-bold shadow-lg transform hover:scale-105 transition-all text-sm md:text-base">
            Click for a Surprise! 🎊
          </motion.button>
        </motion.div>
      </section>

      {/* --- GALLERY SECTION --- */}
      <section id="gallery" className="py-16 md:py-24 bg-white rounded-t-[3rem] md:rounded-[4rem] -mt-10 relative z-20">
        <motion.div 
          className="max-w-6xl mx-auto px-4 md:px-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.05 }}
          variants={sectionVariants}
        >
          <motion.h2 variants={itemVariants} className="text-3xl md:text-4xl font-black text-center mb-12 text-pink-600 flex items-center justify-center gap-3">
            <ImageIcon /> Memory Gallery
          </motion.h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
            {galleryImages.map((img) => (
              <motion.div 
                key={img.id} 
                variants={itemVariants}
                className="relative rounded-3xl overflow-hidden shadow-lg border-4 border-pink-50 bg-white"
                initial={{ filter: "blur(10px)" }}
                onMouseEnter={() => triggerHearts(img.id)}
                onMouseLeave={() => { setHoveredId(null); setHearts([]); }}
                whileHover={{ y: -10, scale: 1.53, filter: "blur(0px)", zIndex: 10 }}>
                <AnimatePresence>
                  {hoveredId === img.id && hearts.map(h => <HeartPop key={h.id} id={h.id} delay={h.delay} />)}
                </AnimatePresence>
                <div className="h-64 md:h-80 w-full overflow-hidden">
                    <img src={img.url} className="w-full h-full object-cover" alt={img.caption} />
                </div>
                <div className="p-4 text-center font-semibold text-gray-700 italic text-sm md:text-base">{img.caption}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* --- MUSIC SECTION (Fixed Re-render Bug) --- */}
      <section id="music" className="py-16 md:py-24 bg-pink-100 px-4">
        <motion.div className="max-w-4xl mx-auto" initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.1 }} variants={sectionVariants}>
          {/* Audio element remains stable outside of the animated content box */}
          <audio ref={audioRef} onEnded={nextSong} onTimeUpdate={handleTimeUpdate}>
             <source src={playlist[currentSongIndex].src} type="audio/mpeg" />
          </audio>

          <div className="relative overflow-hidden rounded-[2.5rem] md:rounded-[4rem] shadow-2xl min-h-[450px] md:min-h-[500px] flex items-center transition-all duration-700"
            style={{ backgroundImage: `url(${galleryImages[currentSongIndex % galleryImages.length].url})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
            
            <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"></div>
            
            <div className="relative z-10 w-full p-6 md:p-8 text-center text-white">
              <div className={`w-24 h-24 md:w-32 md:h-32 mx-auto rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center mb-6 border border-white/40 ${isPlaying ? 'animate-spin-slow' : ''}`}>
                  <Music size={32} />
              </div>

              <AnimatePresence mode="wait">
                <motion.div 
                  key={currentSongIndex}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <h2 className="text-2xl md:text-3xl font-bold mb-1">Our Playlist</h2>
                  <p className="text-xs mb-6 opacity-70">{currentSongIndex + 1} / {playlist.length}</p>
                  
                  <div className="bg-white/10 backdrop-blur-xl rounded-2xl md:rounded-3xl p-4 md:p-6 mb-6 border border-white/20 shadow-2xl max-w-md mx-auto">
                    <p className="font-bold text-lg md:text-xl mb-1 truncate">{playlist[currentSongIndex].title}</p>
                    <p className="text-pink-300 text-sm italic mb-6">{playlist[currentSongIndex].artist}</p>
                    <div className="flex justify-center items-center gap-6 md:gap-8">
                       <button onClick={prevSong} className="hover:scale-110 active:scale-90 transition-transform"><SkipBack size={28} /></button>
                       <button onClick={togglePlay} className="bg-white text-pink-600 p-4 md:p-5 rounded-full shadow-lg active:scale-95 transition-all">
                         {isPlaying ? <Pause size={24} /> : <Play size={24} />}
                       </button>
                       <button onClick={nextSong} className="hover:scale-110 active:scale-90 transition-transform"><SkipForward size={28} /></button>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="max-w-xs md:max-w-md mx-auto relative group mt-4">
                <div className="w-full bg-white/20 h-1.5 md:h-2 rounded-full overflow-hidden">
                  <div style={{ width: `${progress}%` }} className="bg-white h-full shadow-[0_0_10px_#fff] transition-all duration-150" />
                </div>
                <input type="range" min="0" max="100" value={progress} onChange={handleSeek} className="absolute top-0 left-0 w-full h-full opacity-0 cursor-pointer" />
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* --- PUZZLE SECTION --- */}
      <section id="game" className="py-16 md:py-24 bg-white px-4">
        <motion.div className="max-w-6xl mx-auto text-center" initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.1 }} variants={sectionVariants}>
          <motion.h2 variants={itemVariants} className="text-2xl md:text-4xl font-extrabold mb-12 flex items-center justify-center gap-3 text-gray-800">
            <Gamepad2 className="text-pink-500" size={32} /> Solve to See Us!
          </motion.h2>
          <motion.div variants={itemVariants} className="flex justify-center">
            <Puzzle />
          </motion.div>
        </motion.div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="py-8 md:py-12 text-center text-gray-400 border-t bg-white px-4">
        <p className="font-medium italic text-xs md:text-sm">Made with ❤️ for the best person in the world</p>
      </footer>

      {/* --- CUSTOM STYLES --- */}
      <style>{`
        @keyframes spin-slow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .animate-spin-slow { animation: spin-slow 12s linear infinite; }
        input[type='range']::-webkit-slider-thumb { -webkit-appearance: none; width: 14px; height: 14px; background: white; border-radius: 50%; cursor: pointer; border: 2px solid #ec4899; }
      `}</style>
    </div>
  );
};

export default App;










