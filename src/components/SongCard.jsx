import { Play, Pause, Heart, HeartOff } from "lucide-react";

export default function SongCard({
  item,
  isFav,
  toggleFavourite,
  currentTrack,
  setCurrentTrack,
  isPlaying,
  setIsPlaying,
}) {
  const isCurrent = currentTrack && currentTrack.id === item.id;

  const handlePlayPause = () => {
    if (isCurrent) {
      setIsPlaying(!isPlaying); // Toggle play/pause
    } else {
      setCurrentTrack({
        id: item.id,
        title: item.title,
        artist: item.artist,
        cover: item.image,
        src: item.src,
      });
      setIsPlaying(true);
    }
  };

  return (
    <div
      className="relative bg-[#181818] rounded-xl w-[150px] sm:w-[180px] md:w-[200px] flex-shrink-0
                 p-3 flex flex-col shadow-md hover:bg-[#282828] transition-colors duration-300 group"
    >
      {/* Cover Image */}
      <div className="relative cursor-pointer">
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-[150px] sm:h-[180px] md:h-[200px] object-cover rounded-lg"
          draggable={false}
        />

        {/* Fav Icon */}
        <button
          onClick={() => toggleFavourite(item.id)}
          className="absolute top-2 right-2 bg-black/60 p-2 rounded-full text-white 
                     hover:bg-red-500 transition-colors duration-300 cursor-pointer"
        >
          {isFav ? (
            <Heart className="w-4 h-4 fill-red-500" />
          ) : (
            <HeartOff className="w-4 h-4" />
          )}
        </button>

        {/* Play/Pause Button */}
        <button
          onClick={handlePlayPause}
          className="absolute bottom-3 right-3 bg-green-500 p-3 rounded-full shadow-md opacity-0 
                     group-hover:opacity-100 transition-opacity duration-300 cursor-pointer hover:bg-green-600"
        >
          {isCurrent && isPlaying ? (
            <Pause className="w-5 h-5 text-black" />
          ) : (
            <Play className="w-5 h-5 text-black" />
          )}
        </button>
      </div>

      {/* Title & Artist */}
      <h3 className="text-sm sm:text-base font-semibold text-white truncate mt-3">
        {item.title}
      </h3>
      <p className="text-xs text-gray-400 truncate">{item.artist}</p>
    </div>
  );
}
