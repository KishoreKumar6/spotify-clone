// Header.jsx
import { Home, Bell, Users, Download, Menu } from "lucide-react";
import { FiSearch } from "react-icons/fi";
import { SiSpotify } from "react-icons/si";
import { FiFile } from "react-icons/fi";

export default function Header({ query, setQuery }) {
  return (
    <div className="flex items-center justify-between bg-black text-white px-4 py-2 sticky top-0 z-50">
      {/* Left Section */}
      <div className="flex items-center space-x-4">
        <Menu className="w-7 h-7 cursor-pointer md:hidden " />{" "}
        {/* mobile menu */}
        <div className="text-2xl font-bold cursor-pointer">
          <SiSpotify size={24} className="w-8 h-8" />
        </div>
        <div className="border px-2 py-2 rounded-full bg-white/10 border-white/10 hover:bg-gray-800 cursor-pointer">
          <Home className="w-7 h-7 cursor-pointer hidden sm:block" />
        </div>
        <div className="flex-1 max-w-md mx-2 hidden sm:block">
          <div className="flex items-center bg-neutral-800 rounded-full px-4 py-2">
            <FiSearch className="text-gray-400 mr-2" size={30} />
            <input
              type="text"
              placeholder="What do you want to play?"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="bg-transparent outline-none w-130 py-1 text-white placeholder-gray-400"
            />
            <div className="mr-1 flex">
              <div className="text-2xl text-gray-400 mb-1">|</div>
              <span className="ml-2 flex items-center cursor-pointer">
                <FiFile size={25} className="text-gray-400 hover:text-gray-500" />
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center space-x-3 sm:space-x-4">
        <button className="hidden sm:block bg-white text-black px-3 sm:px-3 py-2 rounded-full font-bold cursor-pointer hover:bg-white/80 text-sm">
          Explore Premium
        </button>
        <Download
          className="w-5 h-5 cursor-pointer text-white/50 hover:bg-gray-900 rounded-full "
          title="Install App"
        />
        <label className="text-white/50 hover:bg-gray-900 rounded-full cursor-pointer p-1">install App</label>
        <Bell
          className="w-5 h-5 cursor-pointer hidden sm:block text-white/50 hover:bg-gray-900 rounded-full"
          title="Notifications"
        />
        <Users
          className="w-5 h-5 cursor-pointer hidden sm:block text-white/50 hover:bg-gray-900 rounded-full"
          title="Friends"
        />
        <div className="bg-green-500 w-8 h-8 rounded-full flex items-center justify-center font-bold cursor-pointer text-black">
          K
        </div>
      </div>
    </div>
  );
}
