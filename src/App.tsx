import { useState } from 'react'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className="flex flex-col items-center justify-center min-h-screen px-4 text-center bg-gradient-to-b from-yellow-50 via-amber-100 to-white dark:from-black dark:via-gray-900 dark:to-black font-sans">
        {/* Title */}
        <h1 className="text-4xl md:text-5xl font-normal text-amber-700 dark:text-amber-400 mb-4 drop-shadow-md">
          HG Vaikuntha Vraj Prabhuji Lectures
        </h1>

        {/* Subheading */}
        <div className="text-2xl md:text-3xl text-indigo-800 dark:text-indigo-300 font-normal mb-6">
          IYF-Library (Punjabi Bagh)
        </div>

        {/* Description */}
        <p className="min-w-xl text-lg md:text-xl text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
          The ultimate library empowering devotees on a structured path toward spiritual enlightenment and clarity.  
          Dive into the wisdom of Krishna, the teachings of the Guru-parampara, and nurture your spiritual growth.
        </p>

        {/* Work in progress notice */}
        <div className="text-sm text-gray-500 dark:text-gray-400 italic">
          Work in progress...
        </div>
      </div>
    </>
  )
}

export default App
