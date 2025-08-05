
// export default App

import { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import Sidebar from './components/Sidebar';

function App() {
  const [darkMode, setDarkMode] = useState('dark');
  const [question, setQuestion] = useState('');
  const textareaRef = useRef(null);
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);

  const handleInput = (e) => {
    setQuestion(e.target.value);
    textareaRef.current.style.height = 'auto';
    textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);
      const response = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/ai/generate`, {
        prompt: question,
      });
      console.log(response);
      if (response.status === 200) {
        setAnswer(response.data.result);
        setLoading(false);
        setQuestion('');
        textareaRef.current.style.height = 'auto';
      }
    } catch (error) {
      console.error('error in handleSubmit', error);
    }
  };

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  return (
      <>
    <div className='flex flex-col min-h-screen lg:flex-row'>
      {/* Sidebar - Adjust for mobile */}
      {/* On mobile, the sidebar should probably be a button that reveals a full-screen menu or hidden */}
      {/* For this example, let's assume it has its own responsive logic */}
      <Sidebar />

      {/* Main Content Area */}
      <div className='bg-pink-50 dark:bg-gray-800 min-h-screen w-full lg:w-[80%] text-gray-800 dark:text-white p-4 lg:p-8'>
        <div className='flex flex-col lg:flex-row justify-between items-center mb-6 lg:mb-10'>
          {/* Title */}
          <h1 className='text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight text-center lg:text-left bg-gradient-to-r from-pink-500 via-blue-500 to-green-400 text-transparent bg-clip-text drop-shadow-lg mb-4 lg:mb-0'>
            Coding Instructor AI
          </h1>
          {/* Theme Selector */}
          <select
            className='bg-white dark:bg-gray-700 text-gray-800 dark:text-white p-2 rounded-lg shadow-lg cursor-pointer border border-gray-300 dark:border-gray-600'
            value={darkMode}
            onChange={(e) => setDarkMode(e.target.value)}
          >
            <option value={'dark'}>🌙 Dark</option>
            <option value={'light'}>☀️ Light</option>
          </select>
        </div>

        {/* Content Section: Statistics, Popular Questions, Ask Question */}
        <div className='flex flex-col gap-8'>
          {/* Top Row: Statistics and Popular Questions */}
          <div className='flex flex-col lg:flex-row gap-4 justify-center items-center'>
            {/* Statistics Card */}
            <div className='bg-white h-[250px] dark:bg-gray-700 p-4 w-full md:w-[500px] rounded-lg shadow-lg flex flex-col justify-center items-center gap-3'>
              <div className='flex flex-wrap gap-6 justify-center items-center p-6 rounded-xl shadow-lg border border-gray-200 dark:border-gray-600 text-gray-800 dark:text-white w-full'>
                <div className='flex flex-col justify-center items-center border-r border-gray-300 dark:border-gray-500 pr-6 w-full sm:w-auto text-center'>
                  <h3 className='text-3xl font-bold text-purple-600'>100</h3>
                  <p className='text-sm mt-1 text-gray-500 dark:text-gray-300'>Questions Solved</p>
                </div>
                <div className='flex flex-col justify-center items-center pl-6 w-full sm:w-auto text-center'>
                  <h3 className='text-3xl font-bold text-green-600'>24</h3>
                  <p className='text-sm mt-1 text-gray-500 dark:text-gray-300'>Languages</p>
                </div>
              </div>
            </div>

            {/* Popular Questions Card */}
            <div className='bg-white dark:bg-gray-700 p-6 w-full md:w-[500px] rounded-lg shadow-lg text-gray-800 dark:text-white'>
              <h2 className='text-xl font-semibold mb-4 border-b border-gray-300 dark:border-gray-500 pb-2'>
                Popular Questions
              </h2>
              <ul className='list-disc list-inside space-y-1 text-gray-600 dark:text-gray-300 mb-4'>
                <li className='hover:text-purple-600 transition duration-200 cursor-pointer'>JavaScript Closures</li>
                <li className='hover:text-purple-600 transition duration-200 cursor-pointer'>Python</li>
                <li className='hover:text-purple-600 transition duration-200 cursor-pointer'>React Hooks</li>
                <li className='hover:text-purple-600 transition duration-200 cursor-pointer'>Recursion Patterns</li>
                <li className='hover:text-purple-600 transition duration-200 cursor-pointer'>Async/await</li>
              </ul>
            </div>
          </div>

          {/* Ask a Coding Question Section */}
          <div className='flex flex-col gap-4'>
            <h1 className='text-xl font-semibold text-gray-800 dark:text-white'>Ask a Coding Question</h1>
            <div className='flex flex-col gap-1 border-2 border-purple-400 text-black dark:text-white text-md shadow-lg rounded-lg p-2'>
              <h3>
                How to use: Ask any Data Structures and Algorithm related question in any programming language. This AI is
                specialized to help with coding problems and concepts
              </h3>
              <p>For non-coding questions, responses may be unpredictable</p>
            </div>

            <div className='flex flex-col gap-3'>
              <h2 className='text-gray-800 dark:text-white text-lg font-semibold'>Your Coding Question</h2>
              <textarea
                ref={textareaRef}
                value={question}
                onChange={handleInput}
                placeholder='Ask your coding question...'
                className='resize-none overflow-hidden bg-white dark:bg-gray-700 border-2 border-gray-300 dark:border-gray-800 text-gray-800 dark:text-white text-md shadow-lg rounded-lg p-2 w-full min-h-[100px]'
              />
              <div className='flex justify-center items-center'>
                <button
                  className='text-white rounded-lg p-2 bg-purple-600 cursor-pointer hover:bg-purple-800 duration-100 mt-2'
                  onClick={handleSubmit}
                >
                  Ask Coding Instructor
                </button>
              </div>
            </div>
          </div>

          {/* Instructor Response Section */}
          <div className='flex flex-col gap-4'>
            <div className='bg-white dark:bg-gray-700 text-gray-800 dark:text-white p-4 rounded-lg shadow-lg max-w-full overflow-auto'>
              <h2 className='text-lg font-semibold mb-2'>Instructor Response:</h2>
              {loading ? (
                <p className='text-lg text-gray-600 dark:text-white'>please wait for response....</p>
              ) : (
                <p className='whitespace-pre-wrap'>{answer}</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  </>
  );
}

export default App;
