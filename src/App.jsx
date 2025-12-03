import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Header from "./components/Header";
import Home from "./pages/Home";
import Player from "./components/Player";

function App() {
  const [query, setQuery] = useState("");
  const [currentTrack, setCurrentTrack] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <BrowserRouter>
      <div className="flex flex-col h-screen bg-black text-white">
        {/* Global Header */}
        <Header query={query} setQuery={setQuery} />

        {/* Routes */}
        <div className="flex-1 overflow-y-auto scrollbar-none overflow-x-auto">
          <Routes>
            <Route
              path="/"
              element={
                <Home
                  query={query}
                  setQuery={setQuery}
                  setCurrentTrack={setCurrentTrack}
                  isPlaying={isPlaying}
                  setIsPlaying={setIsPlaying}
                />
              }
            />
          </Routes>
        </div>

        {/* Bottom Music Player (only shows if a song is selected) */}
        {currentTrack && (
          <Player
            currentTrack={currentTrack}
            isPlaying={isPlaying}
            setIsPlaying={setIsPlaying}
          />
        )}
      </div>
    </BrowserRouter>
  );
}

export default App;
