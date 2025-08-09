"use client";
import { useState, useEffect } from "react";

export default function Home() {
  // State for counter and list
  const [count, setCount] = useState(0);
  const [numbersList, setNumbersList] = useState([]);
  const [sortOrder, setSortOrder] = useState("asc"); // "asc" or "desc"

  // Load saved list from localStorage on component mount
  useEffect(() => {
    const savedList = localStorage.getItem("numbersList");
    if (savedList) {
      try {
        const parsedList = JSON.parse(savedList);
        setNumbersList(parsedList);
      } catch (error) {
        console.error("Error loading from localStorage:", error);
        setNumbersList([]);
      }
    }
  }, []);

  // Save list to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem("numbersList", JSON.stringify(numbersList));
    } catch (error) {
      console.error("Error saving to localStorage:", error);
    }
  }, [numbersList]);

  // Increment counter
  const incrementCount = () => {
    setCount(prevCount => prevCount + 1);
  };

  // Decrement counter (not below 0)
  const decrementCount = () => {
    setCount(prevCount => Math.max(0, prevCount - 1));
  };

  // Add current count to list
  const addToList = () => {
    if (count > 0) {
      // Check if the number is already in the list
      if (!numbersList.includes(count)) {
        setNumbersList(prevList => [...prevList, count]);
        console.log(`Added ${count} to the list`);
      } else {
        console.log(`Number ${count} is already in the list`);
      }
      setCount(0); // Reset counter after adding
    }
  };

  // Toggle sort order
  const toggleSort = () => {
    setSortOrder(prevOrder => (prevOrder === "asc" ? "desc" : "asc"));
  };

  // Reset the list
  const resetList = () => {
    setNumbersList([]);
  };

  // Get sorted list based on current sort order
  const getSortedList = () => {
    return [...numbersList].sort((a, b) => {
      return sortOrder === "asc" ? a - b : b - a;
    });
  };

  // Find min and max values for highlighting
  const minValue = numbersList.length > 0 ? Math.min(...numbersList) : null;
  const maxValue = numbersList.length > 0 ? Math.max(...numbersList) : null;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-blue-50">
      <h1 className="text-2xl font-bold text-center mb-6 text-black"> List App</h1>
      <div className="w-full max-w-md space-y-4">
        
        {/* Counter Section */}
        <div className="p-4 bg-white rounded-lg shadow-md">
          <h2 className="text-lg font-semibold mb-3 text-center text-black">Count</h2>
          <div className="flex items-center justify-center gap-4 mb-4">
            <button 
              onClick={decrementCount}
              className="w-10 h-10 rounded-full bg-red-400 text-white flex items-center justify-center text-xl font-bold hover:bg-red-500 transition-colors focus:outline-none focus:ring-2 focus:ring-red-300"
              aria-label="Decrement counter"
            >
              -
            </button>
            <span className="text-2xl font-bold w-10 text-center text-black">{count}</span>
            <button 
              onClick={incrementCount}
              className="w-10 h-10 rounded-full bg-blue-400 text-white flex items-center justify-center text-xl font-bold hover:bg-blue-500 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-300"
              aria-label="Increment counter"
            >
              +
            </button>
          </div>
          <button 
            onClick={addToList}
            disabled={count === 0}
            className={`w-full py-2 rounded-md ${count === 0 ? 'bg-gray-300 cursor-not-allowed' : 'bg-green-500 hover:bg-green-600 text-white'} transition-colors focus:outline-none focus:ring-2 focus:ring-green-300`}
          >
            Add to List
          </button>
        </div>
        
        {/* List Section */}
        <div className="p-4 bg-white rounded-lg shadow-md">
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-lg font-semibold text-black">Numbers List</h2>
            <div className="flex gap-2">
              <button 
                onClick={resetList}
                className="px-3 py-1 text-sm bg-red-500 text-white rounded hover:bg-red-600 transition-colors focus:outline-none focus:ring-2 focus:ring-red-300"
                aria-label="Reset list"
              >
                Reset
              </button>
              <button 
                onClick={toggleSort}
                className="px-3 py-1 text-sm bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors flex items-center gap-1 focus:outline-none focus:ring-2 focus:ring-blue-300"
                aria-label={`Sort ${sortOrder === "asc" ? "ascending" : "descending"}`}
              >
                Sort
              </button>
            </div>
          </div>
          
          <ul className="space-y-2 max-h-60 overflow-y-auto">
            {getSortedList().map((num, index) => (
              <li 
                key={index} 
                className="flex justify-between items-center p-2 rounded bg-amber-50 border border-amber-100"
              >
                <div className="flex items-center gap-2">
                  <span className="font-medium text-black">{num}</span>
                  <span className="text-gray-500 text-xs">#{index + 1}</span>
                  {num === minValue && (
                    <span className="text-xs px-2 py-0.5 bg-yellow-100 text-yellow-800 rounded">Lowest</span>
                  )}
                  {num === maxValue && (
                    <span className="text-xs px-2 py-0.5 bg-green-100 text-green-800 rounded">Highest</span>
                  )}
                </div>
                <button 
                  onClick={() => setNumbersList(numbersList.filter(n => n !== num))}
                  className="text-gray-400 hover:text-red-500 focus:outline-none rounded-full bg-red-50 w-6 h-6 flex items-center justify-center"
                  aria-label={`Remove number ${num}`}
                >
                  ×
                </button>
              </li>
            ))}
          </ul>
          
          {numbersList.length === 0 && (
            <p className="text-center text-black my-4">No numbers added yet</p>
          )}
          
          {numbersList.length > 0 && (
            <p className="text-sm text-black mt-3">Total numbers: {numbersList.length}</p>
          )}
        </div>
      </div>
    </div>
  );
}
