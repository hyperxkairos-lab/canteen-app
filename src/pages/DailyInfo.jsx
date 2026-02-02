import { ChevronLeft, ChevronRight, Download } from "lucide-react";
import React, { useEffect, useState } from "react";
import Loader from "../components/Loader";
import { NepaliDate, ADtoBS, BStoAD } from "nepali-date-library";

const DailyInfo = () => {
  const [loading, setLoading] = useState(false);
  const [currTab, setCurrTab] = useState("All Students");
  const [month, setMonth] = useState("");
  const [day, setDay] = useState("");
  const [displayData, setDisplayData] = useState([]);
  const [currentDate, setCurrentDate] = useState(new NepaliDate()); // Store full date object

  // Helper function to get month name
  const getMonthName = (monthNumber) => {
    const monthList = [
      "Baishakh",
      "Jestha",
      "Ashadh",
      "Shrawan",
      "Bhadra",
      "Ashwin",
      "Kartik",
      "Mangsir",
      "Poush",
      "Magh",
      "Falgun",
      "Chaitra",
    ];
    return monthList[monthNumber - 1] || "";
  };

  // Function to handle date navigation
  const handleDateChange = (direction) => {
    const newDate = new NepaliDate(currentDate);

    if (direction === "left") {
      newDate.setDate(newDate.getDate() - 1);
    } else if (direction === "right") {
      newDate.setDate(newDate.getDate() + 1);
    }

    setCurrentDate(newDate);
    setMonth(getMonthName(newDate.getMonth() + 1));
    setDay(String(newDate.getDate()).padStart(2, "0"));
  };

  // Initialize date on mount
  useEffect(() => {
    const todayBS = new NepaliDate();
    setCurrentDate(todayBS);
    setMonth(getMonthName(todayBS.getMonth() + 1));
    setDay(String(todayBS.getDate()).padStart(2, "0"));
  }, []); // Empty dependency array means this runs once on mount

  const fixCurrTab = (tab) => {
    setCurrTab(tab);
  };

  const getDailyInfo = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/dailyinfo");
      if (!res.ok) {
        console.log(`Error Calling DailyInfoApi: ${res.status}`);
      }
      const data = await res.json();
      const today = data[data.length - 1];
      const students = today.studentsWhoAte.concat(today.studentsWhoDidNotEat);
      console.log("Printing stu");
      const pushData = [];
      for (const student of students) {
        try {
          const response = await fetch(`api/students/${student}`);
          const stu = await response.json();
          console.log(stu);
          pushData.push([
            String(stu.studentId),
            String(stu.name),
            String(stu.classLevel),
            String(stu.balance),
            String(stu.role),
            String(stu.status),
          ]);
        } catch (error) {
          console.log(`Error fetching student: ${error} ${student}`);
        }
      }
      setDisplayData(pushData);
    } catch (error) {
      console.log("Error Retrieving Daily Info");
      console.log(error);
    }
    setLoading(false);
  };

  useEffect(() => {
    getDailyInfo();
  }, []);

  return loading ? (
    <Loader />
  ) : (
    <div className="min-h-screen bg-gray-900 text-white p-6 md:p-6 transition-all delay-200">
      <div className="w-6xl flex flex-col mx-auto space-y-4">
        <div className="flex flex-col items-center text-center gap-4">
          <div className="text-3xl text-white font-semibold">
            <h1>Export Daily Information Report</h1>
          </div>
          <div className="text-[#D4D4D4] max-w-4xl mx-auto px-4">
            <p className="text-center">
              This section provides a comprehensive summary of today's canteen
              activities, including meal counts, inventory updates, and service
              efficiency metrics. Regular monitoring of this information ensures
              smooth operations and informs future planning.
            </p>
          </div>
        </div>
        <div className="bg-[#2B2B2B] py-4 rounded-2xl flex items-center justify-around text-[#D4D4D4]">
          <div>
            <p>Date Range</p>
          </div>
          <div className="flex gap-x-4 items-center">
            <button
              className="border-2 border-[#D4D4D4] rounded-lg p-1 active:opacity-60 cursor-pointer"
              onClick={() => handleDateChange("left")}
            >
              <ChevronLeft className="text-[#D4D4D4]" />
            </button>
            <p>
              {month} {day}
            </p>
            <button
              className="border-2 border-[#D4D4D4] text-[#D4D4D4] rounded-lg p-1 active:opacity-60 cursor-pointer"
              onClick={() => handleDateChange("right")}
            >
              <ChevronRight className="text-[#D4D4D4]" />
            </button>
          </div>
          <div className={`flex bg-[#212121] p-2 gap-x-3 rounded-md `}>
            <button
              className={`p-2 rounded-md hover:cursor-pointer  ${
                currTab === "All Students" && "bg-[#2B2B2B]"
              } `}
              onClick={() => fixCurrTab("All Students")}
            >
              All Students
            </button>
            <button
              className={`p-2 rounded-md hover:cursor-pointer  ${
                currTab === "Monthly" && "bg-[#2B2B2B]"
              } `}
              onClick={() => fixCurrTab("Monthly")}
            >
              Monthly
            </button>
            <button
              className={`p-2 rounded-md hover:cursor-pointer  ${
                currTab === "Dayborders" && "bg-[#2B2B2B]"
              } `}
              onClick={() => fixCurrTab("Dayborders")}
            >
              Dayborders
            </button>
          </div>
        </div>
        {/* 3rd Section */}
        <div className="bg-[#2B2B2B] p-8 rounded-2xl flex flex-col gap-y-5">
          <div className="space-y-1">
            <h1 className="text-xl font-semibold text-[#E2E2E2]">
              Report Data Preview
            </h1>
            <p className="text-[#D4D4D4]">
              A quick look at the data included in your report.
            </p>
          </div>
          <div className="overflow-x-auto rounded-xl border border-gray-700">
            <table className="w-full">
              <thead>
                <tr className="text-lg bg-[#333333]">
                  <th className="p-6 text-left border-b border-gray-700">
                    Student ID
                  </th>
                  <th className="p-6 text-left border-b border-gray-700">
                    Name
                  </th>
                  <th className="p-6 text-left border-b border-gray-700">
                    Class
                  </th>
                  <th className="p-6 text-left border-b border-gray-700">
                    Balance
                  </th>
                  <th className="p-6 text-left border-b border-gray-700">
                    Role
                  </th>
                  <th className="p-6 text-left border-b border-gray-700">
                    Food Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {displayData.map((row, index) => (
                  <tr
                    key={index}
                    className={`border-b border-gray-800 hover:bg-[#3A3A3A] transition-colors ${
                      index % 2 === 0 ? "bg-[#2B2B2B]" : "bg-[#333333]"
                    }`}
                  >
                    <td className="p-4 border-b border-gray-700 text-[#22C39B] font-mono">
                      {row[0]}
                    </td>
                    <td className="p-4 border-b border-gray-700">{row[1]}</td>
                    <td className="p-4 border-b border-gray-700 text-gray-300">
                      {row[2]}
                    </td>
                    <td className="p-4 border-b border-gray-700">{row[3]}</td>
                    <td className="p-4 border-b border-gray-700">{row[4]}</td>
                    <td className="p-4 border-b border-gray-700">
                      {row[5] === "true" ? "Eaten" : "Not Eaten"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div>
          <button className="flex items-center px-5 hover:cursor-pointer active:opacity-60 py-3  justify-center bg-[#22C39B] rounded-lg gap-x-3">
            <Download />
            <span>Export Report</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default DailyInfo;
