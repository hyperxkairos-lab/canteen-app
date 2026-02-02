import { BookMarked, User } from "lucide-react";
import React from "react";
import { IoSearchSharp } from "react-icons/io5";

const Search = () => {
  const data = [
    ["SOO1", "Alice Johnson", "Class 1A", "25", "2023-11-20"],
    ["SOO2", "Bob Williams", "Class 1B", "22", "2023-11-19"],
    ["SOO3", "Charlie Davis", "Class 2A", "28", "2023-11-20"],
    ["SOO4", "Diana Miller", "Class 1A", "24", "2023-11-18"],
    ["SOO5", "Ethan Wilson", "Class 2B", "27", "2023-11-17"],
    ["SOO6", "Fiona Brown", "Class 1B", "23", "2023-11-16"],
    ["SOO7", "George Taylor", "Class 2A", "26", "2023-11-15"],
    ["SOO8", "Hannah Clark", "Class 3A", "29", "2023-11-14"],
    ["SOO9", "Ian Martinez", "Class 3B", "30", "2023-11-13"],
    ["SO10", "Julia Anderson", "Class 1A", "21", "2023-11-12"],
  ];

  return (
    <div className="w-6xl mx-auto p-4 space-y-6">
      {/* Search Section */}
      <div className="bg-[#2B2B2B] p-6 space-y-4 rounded-2xl">
        <h2 className="text-2xl font-bold text-white">
          Search Student Records
        </h2>
        <p className="text-gray-300 font-medium">Student ID or Name</p>

        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex border border-gray-600 rounded-lg p-3 flex-1 gap-3 bg-[#333333]">
            <User className="text-gray-400" />
            <input
              type="text"
              placeholder="Alice Johnson or S001"
              className="outline-none bg-transparent text-white w-full placeholder-gray-500"
            />
          </div>

          <div className="flex border border-gray-600 rounded-lg p-3 flex-1 gap-3 bg-[#333333]">
            <BookMarked className="text-gray-400" />
            <input
              type="text"
              placeholder="Select a Class"
              className="outline-none bg-transparent text-white w-full placeholder-gray-500"
            />
          </div>

          <button className="bg-[#22C39B] px-6 py-3 rounded-lg hover:bg-[#1DB088] transition-colors flex items-center justify-center gap-2 font-medium">
            <IoSearchSharp className="text-lg" />
            <span>Search</span>
          </button>
        </div>
      </div>

      {/* Results Section */}
      <div className="bg-[#2B2B2B] p-6 space-y-4 rounded-2xl">
        <h3 className="text-xl font-bold text-white">Search Results</h3>

        {/* Table */}
        <div className="overflow-x-auto rounded-xl border border-gray-700">
          <table className="w-full">
            {/* Header */}
            <thead>
              <tr className="bg-[#333333] border-b border-gray-700">
                <th className="p-4 text-left font-semibold text-gray-300">
                  ID
                </th>
                <th className="p-4 text-left font-semibold text-gray-300">
                  Name
                </th>
                <th className="p-4 text-left font-semibold text-gray-300">
                  Class
                </th>
                <th className="p-4 text-left font-semibold text-gray-300">
                  Meal Count
                  <div className="text-xs text-gray-400 font-normal">Week</div>
                </th>
                <th className="p-4 text-left font-semibold text-gray-300">
                  Last Meal Date
                </th>
              </tr>
            </thead>

            {/* Body */}
            <tbody>
              {data.map((student, index) => (
                <tr
                  key={index}
                  className={`border-b border-gray-800 hover:bg-[#3A3A3A] transition-colors ${
                    index % 2 === 0 ? "bg-[#2B2B2B]" : "bg-[#333333]"
                  }`}
                >
                  <td className="p-4 font-mono text-[#22C39B] font-medium">
                    {student[0]}
                  </td>
                  <td className="p-4 text-white font-medium">{student[1]}</td>
                  <td className="p-4">
                    <span className="px-3 py-1 bg-[#3A3A3A] rounded-full text-sm text-gray-300">
                      {student[2]}
                    </span>
                  </td>
                  <td className="p-4 text-white font-bold">{student[3]}</td>
                  <td className="p-4 text-gray-300">{student[4]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="flex justify-between items-center pt-4 text-sm text-gray-400">
          <div>Showing {data.length} students</div>
          <div className="flex gap-2">
            <button className="px-3 py-1 rounded border border-gray-600 hover:bg-[#333333] transition-colors">
              Previous
            </button>
            <button className="px-3 py-1 rounded border border-gray-600 hover:bg-[#333333] transition-colors">
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Search;
