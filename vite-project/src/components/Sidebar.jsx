import { FaHome, FaUserGraduate, FaQuestionCircle, FaCog, FaCode } from 'react-icons/fa';

function Sidebar() {
  return (
    <div className="dark:bg-gray-900 bg-purple-100 w-[20%] min-h-screen dark:text-white text-black flex flex-col justify-between p-4">
      {/* Top Section: Logo + Title */}
      <div>
        <div className="flex items-center gap-3 mb-8">
          {/* Replace with your actual logo */}
          <div className="bg-purple-600 text-white rounded-full w-10 h-10 flex items-center justify-center text-xl font-bold">
            AI
          </div>
          <h1 className="text-xl font-bold">DSA Instructor</h1>
        </div>

        {/* Navigation Links */}
        <nav className="flex flex-col gap-4">
          <div className="flex items-center gap-3 cursor-pointer hover:text-purple-400 transition">
            <FaHome /> <span>Dashboard</span>
          </div>
          <div className="flex items-center gap-3 cursor-pointer hover:text-purple-400 transition">
            <FaCode /> <span>Practice</span>
          </div>
          <div className="flex items-center gap-3 cursor-pointer hover:text-purple-400 transition">
            <FaQuestionCircle /> <span>Ask AI</span>
          </div>
          <div className="flex items-center gap-3 cursor-pointer hover:text-purple-400 transition">
            <FaUserGraduate /> <span>Progress</span>
          </div>
          <div className="flex items-center gap-3 cursor-pointer hover:text-purple-400 transition">
            <FaCog /> <span>Settings</span>
          </div>
        </nav>
      </div>

      {/* Footer */}
      <footer className="text-sm text-gray-400 mt-8">
        <p className="text-center">&copy; 2025 DSA Bot</p>
        <p className="text-center">All rights reserved</p>
      </footer>
    </div>
  );
}

export default Sidebar;