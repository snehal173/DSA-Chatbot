import { FaHome, FaUserGraduate, FaQuestionCircle, FaCog, FaCode, FaTimes } from 'react-icons/fa';

/**
 * Sidebar component for navigation.
 * It is responsive, acting as an overlay on small screens and a fixed sidebar on large screens.
 *
 * @param {object} props - Component props.
 * @param {boolean} props.isOpen - Controls the visibility of the sidebar (for mobile overlay).
 * @param {function} props.setIsOpen - Function to set the sidebar's open/close state.
 */
function Sidebar({ isOpen, setIsOpen }) {
  return (
    
    <div
      className={`
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        fixed inset-y-0 left-0 z-50 w-64
        bg-purple-100 dark:bg-gray-900 text-gray-800 dark:text-white
        flex flex-col justify-between p-4
        transform transition-transform ease-in-out duration-300
        lg:translate-x-0 lg:static lg:w-[20%] lg:min-h-screen
      `}
    >
      {/* Close button for mobile view - visible only on small screens */}
      <div className="lg:hidden flex justify-end mb-4">
        <button onClick={() => setIsOpen(false)} className="text-gray-800 dark:text-white text-2xl p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition">
          <FaTimes />
        </button>
      </div>

      {/* Top Section: Logo + Title */}
      <div>
        <div className="flex items-center gap-3 mb-8">
          {/* Replace with your actual logo */}
          <div className="bg-purple-600 text-white rounded-full w-10 h-10 flex items-center justify-center text-xl font-bold">
            AI
          </div>
          <h1 className="text-xl font-bold text-gray-800 dark:text-white">DSA Instructor</h1>
        </div>

        {/* Navigation Links */}
        <nav className="flex flex-col gap-4">
          <div className="flex items-center gap-3 cursor-pointer hover:text-purple-600 transition p-2 rounded-lg">
            <FaHome /> <span>Dashboard</span>
          </div>
          <div className="flex items-center gap-3 cursor-pointer hover:text-purple-600 transition p-2 rounded-lg">
            <FaCode /> <span>Practice</span>
          </div>
          <div className="flex items-center gap-3 cursor-pointer hover:text-purple-600 transition p-2 rounded-lg">
            <FaQuestionCircle /> <span>Ask AI</span>
          </div>
          <div className="flex items-center gap-3 cursor-pointer hover:text-purple-600 transition p-2 rounded-lg">
            <FaUserGraduate /> <span>Progress</span>
          </div>
          <div className="flex items-center gap-3 cursor-pointer hover:text-purple-600 transition p-2 rounded-lg">
            <FaCog /> <span>Settings</span>
          </div>
        </nav>
      </div>

      {/* Footer */}
      <footer className="text-sm text-gray-500 dark:text-gray-400 mt-8">
        <p className="text-center">&copy; 2025 DSA Bot</p>
        <p className="text-center">All rights reserved</p>
      </footer>
    </div>
  );
}

export default Sidebar;