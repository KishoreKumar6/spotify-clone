import { items } from "../data";
import { Plus, List, Maximize2 } from "lucide-react";
import { FaArrowLeft } from "react-icons/fa";

export default function Sidebar({ favourites, setCurrentTrack, setIsPlaying }) {
  const handlePlayFavourite = (fav) => {
    if (!fav) return;
    setCurrentTrack({
      id: fav.id,
      title: fav.title,
      artist: fav.artist,
      cover: fav.image,
      src: fav.src,
    });
    setIsPlaying(true);
  };

  return (
    <div className="hidden md:flex w-100 bg-white/10 text-white h-screen p-4 flex-col rounded-lg ml-2">
      {/* Header */}
      <div className="flex justify-between items-center mb-4 ">
        <h2 className="font-bold text-lg flex items-center gap-2">
          <FaArrowLeft size={15} />
          Your Library
        </h2>
        <div className="flex items-center space-x-3">
          <button className="p-1 hover:bg-gray-800 rounded-full flex items-center border border-white/10 bg-white/5 px-4 cursor-pointer">
            <Plus size={18} />
            <label className="cursor-pointer">Create</label>
          </button>
          <button className="p-1 hover:bg-gray-800 rounded-full cursor-pointer">
            <Maximize2 className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer" />
          </button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex space-x-2 mb-4">
        <button className="bg-white/5 px-3 py-1 rounded-full text-sm font-medium cursor-pointer">
          Artists
        </button>
      </div>

      {/* Search + Sort */}
      <div className="flex justify-between items-center mb-4">
        <input
          type="text"
          placeholder="Search in your Library"
          className="bg-white/10 text-gray-300 text-sm px-3 py-1 rounded-md w-50 focus:outline-none "
        />
        <span className="text-gray-400 text-sm cursor-pointer hover:text-white flex gap-2 items-center">
          Recents
          <List size={18} />
        </span>
      </div>

      {/* Items List */}
      <div className="overflow-y-auto scrollbar-hide flex-1">
        <ul className="space-y-3">
          {favourites.length === 0 ? (
            <p className="text-gray-500 text-sm">No favourites yet</p>
          ) : (
            favourites.map((id) => {
              const fav = items.find((i) => i.id === id);
              return (
                <li
                  key={id}
                  onClick={() => handlePlayFavourite(fav)}
                  className="flex items-center space-x-3 hover:bg-gray-800 p-2 rounded-md cursor-pointer"
                >
                  <img
                    src={fav?.image || "https://via.placeholder.com/40"}
                    alt={fav?.title}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div className="truncate">
                    <p className="text-sm font-medium">{fav?.title}</p>
                    <p className="text-xs text-gray-400 truncate">
                      {fav?.artist}
                    </p>
                  </div>
                </li>
              );
            })
          )}
        </ul>
      </div>
    </div>
  );
}
