import React from "react";

const StaffCard = ({ staff }) => {
  const photo = staff.photo;
  const name = staff.name;
  const role = staff.role;
  console.log("Data recerived in Staff Card");
  console.log(photo);
  return (
    <div
      className="bg-[#2B2B2B] flex flex-col gap-y-2 items-center justify-center rounded-2xl py-8 px-16 
     "
    >
      <div>
        <img
          src={`http://localhost:4000${photo}`}
          alt="Employee"
          className="w-40 h-40 rounded-full"
        />
      </div>
      <p className="">{name}</p>
      <p className="text-[#A0A0A0] text-base ">{role}</p>
    </div>
  );
};

export default StaffCard;
