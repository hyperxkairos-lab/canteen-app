import React, { useEffect, useState } from "react";
import StaffCard from "../components/StaffCard";
import Loader from "../components/Loader";

const Staff = () => {
  const [loading, setLoading] = useState(false);
  const [staffs, setStaffs] = useState([]);

  const getStaffs = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/staff");
      const data = await res.json();
      setStaffs(data);
    } catch (error) {
      console.log(`Error getting staffs`);
      console.log(error);
    }
    setLoading(false);
  };

  useEffect(() => {
    getStaffs();
  }, []);
  return loading ? (
    <Loader />
  ) : (
    <div className="flex gap-6 w-6xl flex-wrap items-center justify-center ">
      {staffs.map((staff, i) => {
        return <StaffCard staff={staff} key={i} />;
      })}
    </div>
  );
};

export default Staff;
