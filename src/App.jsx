// import "./App.css";

import { Route, Routes } from "react-router-dom";
import Search from "./pages/Search";
import Staff from "./pages/Staff";
import UserProfile from "./pages/UserProfile";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import DailyInfo from "./pages/DailyInfo";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";
import Cart from "./pages/Cart";
import { useState } from "react";
import AdminPanel from "./pages/AdminPanel";
import StudentManagement from "./pages/StudentManagement";
import TransactionData from "./pages/TransactionData";
import MenuManagement from "./pages/MenuManagement";
import StaffManagement from "./pages/StaffManagement";

function App() {
  return (
    <div className="w-screen h-screen font-inter overflow-x-hidden flex flex-col bg-gray-900">
      <Navbar />
      <div className="flex-1 flex items-center justify-center w-full">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/daily-info" element={<DailyInfo />} />
          <Route path="/search" element={<Search />} />
          <Route path="/staff" element={<Staff />} />
          <Route path="/user-profile" element={<UserProfile />} />
          <Route path="/login" element={<Login />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/admin-panel" element={<AdminPanel />} />
          <Route path="/admin/students" element={<StudentManagement />} />
          <Route path="/admin/menu" element={<MenuManagement />} />
          <Route path="/admin/staff-management" element={<StaffManagement />} />
          <Route path="/admin/transactions" element={<TransactionData />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
