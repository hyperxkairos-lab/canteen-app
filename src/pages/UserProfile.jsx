import { Download, Mail } from "lucide-react";
import React from "react";

const UserProfile = () => {
  const user = {
    name: "Samantha Green",
    post: "Canteen Administrator",
    gmail: "samantha.green@canteenadmin.com",
    image:
      "https://news.tulane.edu/sites/default/files/styles/manual_crop/public/2025-05/studentspotlight_samanthagreen_final_042225-4128-cropped_0.png?itok=Sci9fmsX",
  };
  const name = user.name;
  const post = user.post;
  const gmail = user.gmail;
  const image = user.image;

  return (
    <div className="w-5xl p-4 space-y-6">
      <div className="flex justify-between bg-[#2B2B2B] p-6 rounded-2xl items-center">
        <div className="flex gap-x-4 items-center justify-center">
          <div>
            <img
              src={image}
              alt="Image"
              className="w-20 h-20 rounded-full object-cover"
            />
          </div>
          <div className="">
            <p className="text-[20px]">{name}</p>
            <p className="text-[#6F6F6F] text-[15px]">{post}</p>
            <p className="text-[#22C39B] flex space-x-1 items-center text-[15px]">
              <Mail width={16} height={20} />
              <span>{gmail}</span>
            </p>
          </div>
        </div>
        <div>
          <button className="text-[#22C39B] border-[#DEE1E6] border bg-[#242222] py-2 px-3 rounded-md hover:cursor-pointer active:opacity-70">
            Edit Profile
          </button>
        </div>
      </div>
      <div className="flex flex-col bg-[#2B2B2B] p-6 space-y-4 rounded-2xl ">
        <div>
          <p className="text-lg">Data & Profile</p>
        </div>
        <div className="flex justify-between">
          <div className="flex gap-2 items-center">
            <Download size={16} />
            <p>Download User Data</p>
          </div>
          <div>
            <button className="text-[#22C39B] border-[#DEE1E6] border bg-[#242222] py-2 px-3 rounded-md hover:cursor-pointer active:opacity-70">
              Download
            </button>
          </div>
        </div>
      </div>
      <div>
        <button className="bg-[#22C39B] p-3 rounded-md hover:cursor-pointer active:opacity-70 float-right">
          Save Changes
        </button>
      </div>
    </div>
  );
};

export default UserProfile;
