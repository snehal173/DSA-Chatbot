// import { useState,useRef,useEffect } from 'react'
// import axios from 'axios';

// import Sidebar from './components/Sidebar'
// function App() {
//    const [darkMode,setDarkMode]=useState('dark')
//     const [question, setQuestion] = useState('');
//     const textareaRef = useRef(null);
//     const [answer,setAnswer]=useState('');
//     const [loading,setLoading]=useState(false);
//    const handleInput = (e) => {
//     setQuestion(e.target.value);
//     // Auto resize
//     textareaRef.current.style.height = 'auto'; // Reset height
//     textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px'; // Set to scroll height
//   };
//    const handleSubmit=async()=>{
//     try{
//       setLoading(true);
//       const response=await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/ai/generate`,{
//         prompt:question
//       })
//       console.log(response);
//       if(response.status===200){
        
//         setAnswer(response.data.result);
//         setLoading(false);
//         setQuestion('');
//          textareaRef.current.style.height = 'auto'; // Reset height
//       }

//     }catch(error){
//       console.error("error in handleSubmit",error);
//     }
//    }

//   useEffect(() => {
//   const root = document.documentElement;
//   if (darkMode === 'dark') {
//     root.classList.add('dark');
//   } else {
//     root.classList.remove('dark');
//   }
//   }, [darkMode]);
//   return (
   
//     <>
//      <div className={darkMode==='dark'?'dark':'light'}>
//     <div className='flex min-h-screen '>
//       <Sidebar />
//       <div className='dark:bg-gray-800 bg-amber-100 min-h-screen w-[80%]'>
//      <div className='flex justify-between items-center text-white m-3'>
//        <h1 className="text-5xl font-extrabold leading-tight bg-gradient-to-r from-pink-500 via-blue-500 to-green-400 text-transparent bg-clip-text drop-shadow-lg">
//       Coding Instructor AI
//     </h1>
//     <select className='bg-gray-700 text-white p-2 rounded-lg shadow-lg cursor-pointer' value={darkMode} onChange={(e)=> setDarkMode(e.target.value)}>
//       <option value={'dark'}>🌙 Dark</option>
//       <option value={'light'}>☀️ Light</option>
//     </select>
//      </div>

//     <div className='flex flex-col gap-4 mt-5 '>
//       <div className='flex gap-4 justify-center items-center '>
//         <div className='bg-gray-700 p-4 w-[500px] h-[230px] rounded-lg shadow-lg  flex flex-col justify-center items-center gap-3'>
          
//         <div className='flex gap-6 justify-center items-center p-6 rounded-xl shadow-lg text-white'>
//   {/* Questions Solved */}
//   <div className='flex flex-col justify-center items-center border-r border-gray-500 pr-6'>
//     {/* <SomeIcon className="text-3xl mb-1 text-purple-400" /> */}
//     <h3 className='text-3xl font-bold text-purple-400'>100</h3>
//     <p className='text-sm mt-1 text-gray-300'>Questions Solved</p>
//   </div>

//   {/* Languages */}
//   <div className='flex flex-col justify-center items-center pl-6 bg-gray-700'>
//     {/* <AnotherIcon className="text-3xl mb-1 text-green-400" /> */}
//     <h3 className='text-3xl font-bold text-green-400'>24</h3>
//     <p className='text-sm mt-1 text-gray-300'>Languages</p>
//   </div>
// </div>
//         </div>

//         <div className="bg-gray-700 p-6 w-[500px] h-[230px] rounded-lg shadow-lg text-white">
//   <h2 className="text-xl font-semibold mb-4 border-b border-gray-400 pb-2">
//     Popular Questions
//   </h2>

//   <ul className="list-disc list-inside space-y-1 text-gray-200 mb-4">
//     <li className="hover:text-purple-400 transition duration-200 cursor-pointer">
//       JavaScript Closures
//     </li>
//     <li className="hover:text-purple-400 transition duration-200 cursor-pointer">
//       Python
//     </li>
//     <li className="hover:text-purple-400 transition duration-200 cursor-pointer">
//       React Hooks
//     </li>
//     <li className="hover:text-purple-400 transition duration-200 cursor-pointer">
//       Recursion Patterns
//     </li>
//     <li className="hover:text-purple-400 transition duration-200 cursor-pointer">
//       Async/await
//     </li>
//   </ul>
// </div>


//       </div>
//       <div className='flex flex-col m-3 gap-4'>
//         <h1 className='text-xl font-semibold text-white'>Ask a Coding Question</h1>
//         <div className=' h-[90px] flex flex-col gap-1 border-2 border-purple-400 text-white text-md shadow-lg rounded-lg p-2' >
//         <h3> How to use:Ask any Data Structures and Algorithm related question in any programming language. This AI is specialed to help with coding problems and concepts </h3>
//          <p>For non-coding questions,responses may be unpredictable</p>
//         </div>

//         <div className='flex flex-col gap-3 '>
//             <h2 className='text-white text-lg font-semibold'>Your Coding Question</h2>

//              <textarea
//       ref={textareaRef}
//       value={question}
//       onChange={handleInput}
//       placeholder="Ask your coding question..."
//       className="resize-none overflow-hidden bg-gray-700 border-2 border-gray-800 text-white text-md shadow-lg rounded-lg p-2 w-full min-h-[100px]"
//     />

//           <div className='flex justify-center items-center'>
//           <button className='text-white rounded-lg p-2  bg-purple-600 cursor-pointer hover:bg-purple-800 duration-100 ' onClick={handleSubmit}> Ask Coding Instructor</button>
//          </div>
//         </div>
//       </div>

//       <div className='flex flex-col gap-4 m-3'>
  
//    <div className='bg-gray-700 text-white p-4 rounded-lg shadow-lg max-w-full overflow-auto'>
//   <h2 className='text-lg font-semibold mb-2'>Instructor Response:</h2>
//  {loading ? ( <p className='text-lg text-white'>please wait for response....</p>) : ( <p className='whitespace-pre-wrap'>{answer}</p> )}
 
// </div>
  
// </div>
//     </div>
// </div>

//     </div>
//     </div>
//     </>
//   )
// }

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
      <div className='flex min-h-screen'>
        {/* The Sidebar component will need its own light/dark styles */}
        <Sidebar />

        {/* Main Content Area */}
        {/* Default styles for light mode, dark: for dark mode */}
        <div className='bg-pink-50 dark:bg-gray-800 min-h-screen w-[80%] text-gray-800 dark:text-white'>
          <div className='flex justify-between items-center m-3'>
            <h1 className='text-5xl font-extrabold leading-tight bg-gradient-to-r from-pink-500 via-blue-500 to-green-400 text-transparent bg-clip-text drop-shadow-lg'>
              Coding Instructor AI
            </h1>
            <select
              className='bg-white dark:bg-gray-700 text-gray-800 dark:text-white p-2 rounded-lg shadow-lg cursor-pointer border border-gray-300 dark:border-gray-600'
              value={darkMode}
              onChange={(e) => setDarkMode(e.target.value)}
            >
              <option value={'dark'}>🌙 Dark</option>
              <option value={'light'}>☀️ Light</option>
            </select>
          </div>

          <div className='flex flex-col gap-4 mt-5'>
            <div className='flex gap-4 justify-center items-center'>
              {/* Statistics Card */}
              <div className='bg-white dark:bg-gray-700 p-4 w-[500px] h-[230px] rounded-lg shadow-lg flex flex-col justify-center items-center gap-3'>
                <div className='flex gap-6 justify-center items-center p-6 rounded-xl shadow-lg border border-gray-200 dark:border-gray-600 text-gray-800 dark:text-white'>
                  <div className='flex flex-col justify-center items-center border-r border-gray-300 dark:border-gray-500 pr-6'>
                    <h3 className='text-3xl font-bold text-purple-600'>100</h3>
                    <p className='text-sm mt-1 text-gray-500 dark:text-gray-300'>Questions Solved</p>
                  </div>
                  <div className='flex flex-col justify-center items-center pl-6'>
                    <h3 className='text-3xl font-bold text-green-600'>24</h3>
                    <p className='text-sm mt-1 text-gray-500 dark:text-gray-300'>Languages</p>
                  </div>
                </div>
              </div>

              {/* Popular Questions Card */}
              <div className='bg-white dark:bg-gray-700 p-6 w-[500px] h-[230px] rounded-lg shadow-lg text-gray-800 dark:text-white'>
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

            <div className='flex flex-col m-3 gap-4'>
              <h1 className='text-xl font-semibold text-gray-800 dark:text-white'>Ask a Coding Question</h1>
              <div className='h-[90px] flex flex-col gap-1 border-2 border-purple-400 text-black dark:text-white text-md shadow-lg rounded-lg p-2'>
                <h3>How to use: Ask any Data Structures and Algorithm related question in any programming language. This AI is specialed to help with coding problems and concepts</h3>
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
                    className='text-white rounded-lg p-2 bg-purple-600 cursor-pointer hover:bg-purple-800 duration-100'
                    onClick={handleSubmit}
                  >
                    Ask Coding Instructor
                  </button>
                </div>
              </div>
            </div>

            <div className='flex flex-col gap-4 m-3'>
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
