import { Pencil, Trash } from "lucide-react";
import React, { useState } from "react";

const StaffManagement = () => {
  const [formData, setFormData] = useState({
    name: "",
    grade: "",
  });
  const staffs = [
    {
      name: "Deepson Khadka",
      email: "deepson.khadka@example.com",
      phone: "+977-9801234567",
    },
    {
      name: "Reejan Koirala",
      email: "reejan.koirala@example.com",
      phone: "+977-9812345678",
    },
    {
      name: "Pranjal Pudel",
      email: "pranjal.pudel@example.com",
      phone: "+977-9823456789",
    },
    {
      name: "Anita Sharma",
      email: "anita.sharma@example.com",
      phone: "+977-9834567890",
    },
    {
      name: "Bikash Rai",
      email: "bikash.rai@example.com",
      phone: "+977-9845678901",
    },
    {
      name: "Chandra Gurung",
      email: "chandra.gurung@example.com",
      phone: "+977-9856789012",
    },
    {
      name: "Dipika Thapa",
      email: "dipika.thapa@example.com",
      phone: "+977-9867890123",
    },
    {
      name: "Eshan Bhattarai",
      email: "eshan.bhattarai@example.com",
      phone: "+977-9878901234",
    },
    {
      name: "Firoz Ansari",
      email: "firoz.ansari@example.com",
      phone: "+977-9889012345",
    },
    {
      name: "Gita Poudel",
      email: "gita.poudel@example.com",
      phone: "+977-9890123456",
    },
  ];
  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const handleSubmit = (event) => {
    event.preventDefault();
    console.log("Form Submitted Succesfully!, ", formData);
    alert("Student Added!");
    setFormData({
      name: "",
      grade: "",
    });
  };
  return (
    <div className="w-5xl py-5">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Staff Management</h1>
        <p className="text-gray-400">Manage staff accounts and information</p>
      </div>
      <form
        className="bg-gray-900 border-gray-700 border px-6 py-6 rounded-xl mb-8"
        onSubmit={handleSubmit}
      >
        <h2 className="text-xl font-semibold mb-3">Add New Staff</h2>
        <p className="text-gray-400">Fill in the details to add a new Staff</p>
        <div className="flex ml-8 mt-3 flex-col">
          <div className="flex gap-x-5">
            <div className="flex flex-col gap-y-1">
              <label htmlFor="name" className="block font-medium text-gray-300">
                Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Deepson Khadka"
                required
                className="w-full bg-gray-800 px-4 py-3 rounded-lg focus:outline-0 focus:ring-2 focus:ring-[#22C39B] transition-all border border-gray-700 text-white"
                value={formData.name}
                onChange={handleInputChange}
              />
            </div>
            <div className="flex flex-col gap-y-1">
              <label
                htmlFor="grade"
                className="text-gray-300 block font-medium"
              >
                Grade <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                required
                name="grade"
                id="grade"
                placeholder="10"
                min="1"
                max="12"
                className="bg-gray-800 w-full px-4 py-3 rounded-lg text-white border border-gray-700 focus:outline-0 focus:ring-2 focus:ring-[#22C39B] transition-all"
                value={formData.grade}
                onChange={handleInputChange}
              />
            </div>
          </div>
          <div className="mt-5">
            <button
              className="bg-gradient-to-r from-[#22C39B] to-[#1DA58A] text-white font-semibold px-4 py-3 rounded-lg hover:opacity-90 active:scale-[0.98] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#22C39B] focus:ring-offset-2 focus:ring-offset-gray-800 hover:cursor-pointer"
              type="submit"
            >
              Add Staff
            </button>
          </div>
        </div>
      </form>
      {/* Student Records Section */}
      <div>
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold mb-2">Current Student Records</h2>
            <p className="text-gray-400 mb-6">
              View and manage all registered Students
            </p>
          </div>
          <div className="text-gray-300">
            Total Students:{" "}
            <span className="text-white font-bold">{staffs.length}</span>
          </div>
        </div>
        <div className="overflow-x-auto rounded-lg border border-gray-700">
          <table className="min-w-full divide-y divide-gray-700">
            <thead className="bg-gray-800">
              <tr className="">
                <th className="text-left px-6 py-4 font-semibold text-gray-300">
                  Student ID
                </th>
                <th className="text-left px-6 py-4 font-semibold text-gray-300">
                  Name
                </th>
                <th className="text-left px-6 py-4 font-semibold text-gray-300">
                  Email
                </th>
                <th className="text-left px-6 py-4 font-semibold text-gray-300">
                  Phone No.
                </th>
                <th className="text-left px-6 py-4 font-semibold text-gray-300">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {staffs.map((student, index) => (
                <tr key={index} className="hover:bg-gray-800/50 cursor-pointer">
                  <td className="px-6 py-4 whitespace-nowrap font-mono">
                    #{index + 1}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {student.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-300">
                    {student.email}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {student.phone}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex gap-2 ">
                      <Pencil
                        size={20}
                        className="hover:text-[#22C39B] transition-all active:opacity-70"
                      />
                      <Trash
                        size={20}
                        className="hover:text-red-500 transition-all active:opacity-70"
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default StaffManagement;
