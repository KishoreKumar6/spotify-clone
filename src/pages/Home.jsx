import { useState, useEffect } from "react";
import { items } from "../data";
import Sidebar from "../components/Sidebar";
import SongCard from "../components/SongCard";

export default function Home({
  query,
  setQuery,
  currentTrack,
  setCurrentTrack,
  isPlaying,
  setIsPlaying,
}) {
  const [favourites, setFavourites] = useState(() => {
    const saved = localStorage.getItem("favourites");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("favourites", JSON.stringify(favourites));
  }, [favourites]);

  const toggleFavourite = (id) => {
    setFavourites((prev) =>
      prev.includes(id) ? prev.filter((fid) => fid !== id) : [...prev, id]
    );
  };

  const filtered = items.filter((item) =>
    item.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="flex h-screen flex-col md:flex-row">
      <Sidebar
        favourites={favourites}
        setCurrentTrack={setCurrentTrack}
        setIsPlaying={setIsPlaying}
      />

      <div className="flex-1 bg-white/10 ml-2 rounded-lg text-white overflow-y-auto scrollbar-none mr-2">
        {/* === Category Tabs & Hero Card omitted for brevity (keep same) */}
        {/* === Category Tabs === */}{" "}
        <div className="flex space-x-3 px-4 pt-4 sticky z-20 top-0 bg-white/5 py-4 backdrop-blur">
          {" "}
          <button className="px-4 py-1 rounded-full bg-white cursor-pointer text-black text-sm font-semibold">
            {" "}
            All{" "}
          </button>{" "}
          <button className="px-4 py-1 rounded-full bg-white/10 cursor-pointer text-white text-sm">
            {" "}
            Music{" "}
          </button>{" "}
          <button className="px-4 py-2 rounded-full bg-white/10 cursor-pointer text-white text-sm">
            {" "}
            Podcasts{" "}
          </button>{" "}
        </div>
        <div className="px-4 pt-6">
          {" "}
          <div className="bg-gradient-to-r from-yellow-600 to-yellow-300 rounded-lg p-6 flex flex-col md:flex-row items-center justify-between">
            {" "}
            {/* Left Content */}{" "}
            <div>
              {" "}
              <h2 className="text-white font-bold text-xl sm:text-2xl mb-2">
                {" "}
                1. Start playing{" "}
              </h2>{" "}
              <p className="text-white/80 text-sm sm:text-base max-w-xs">
                {" "}
                Search, browse, and play your favorite artists and creators.{" "}
              </p>{" "}
              <div className="flex space-x-4 mt-4">
                {" "}
                <button className="bg-green-600 text-black px-4 py-2 rounded-full text-sm font-bold hover:bg-green-500 transition cursor-pointer">
                  {" "}
                  Search{" "}
                </button>{" "}
                <button className="text-black text-sm font-semibold hover:underline cursor-pointer">
                  {" "}
                  Show more tips{" "}
                </button>{" "}
              </div>{" "}
            </div>{" "}
            {/* Right Content - fake preview cards */}{" "}
            <div className="flex space-x-2 mt-4 md:mt-0">
              {" "}
              <div className="bg-white w-20 h-28 rounded-md shadow-md flex items-center justify-center text-xs font-semibold text-black">
                {" "}
                Serotonin{" "}
              </div>{" "}
              <div className="bg-white w-20 h-28 rounded-md shadow-md flex items-center justify-center text-xs font-semibold text-black">
                {" "}
                Lofi beats{" "}
              </div>{" "}
              <div className="bg-white w-20 h-28 rounded-md shadow-md flex items-center justify-center text-xs font-semibold text-black">
                {" "}
                Energy{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>
        {/* === Section: Big Hits === */}
        <div className="px-4 mt-6">
          <div className="flex justify-between items-center">
            <h2 className="text-lg sm:text-xl font-bold">Big Hits!</h2>
            <button className="text-sm text-gray-400 hover:underline cursor-pointer">
              Show all
            </button>
          </div>

          <div className="flex space-x-4 mt-4 overflow-x-auto scrollbar-none">
            {filtered.slice(0, 5).map((item) => (
              <SongCard
                key={item.id}
                item={item}
                isFav={favourites.includes(item.id)}
                toggleFavourite={toggleFavourite}
                currentTrack={currentTrack}
                setCurrentTrack={setCurrentTrack}
                isPlaying={isPlaying}
                setIsPlaying={setIsPlaying}
              />
            ))}
          </div>
        </div>
        {/* === Section: Editor's Pick === */}
        <div className="px-4 mt-8 mb-8">
          <div className="flex justify-between items-center">
            <h2 className="text-lg sm:text-xl font-bold">Editor's Pick</h2>
            <button className="text-sm text-gray-400 hover:underline cursor-pointer">
              Show all
            </button>
          </div>

          <div className="flex space-x-4 mt-4 overflow-x-auto scrollbar-none">
            {filtered.slice(5, 10).map((item) => (
              <SongCard
                key={item.id}
                item={item}
                isFav={favourites.includes(item.id)}
                toggleFavourite={toggleFavourite}
                currentTrack={currentTrack}
                setCurrentTrack={setCurrentTrack}
                isPlaying={isPlaying}
                setIsPlaying={setIsPlaying}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
