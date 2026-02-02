import { Pencil, Plus, Trash, X } from "lucide-react";
import React, { useState } from "react";

const MenuManagement = () => {
  // const todaysMenuItems = [];
  const [activeSection, setActiveSection] = useState("Dishes");
  const [isAddingItem, setIsAddingItem] = useState(false);
  const [todaysMenuItems, setTodaysMenuItems] = useState({
    Dishes: [],
    Snacks: [],
    Desserts: [],
  });
  const [formData, setFormData] = useState({
    DishName: "",
    Price: "",
    Image: "",
  });
  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    console.log("Form Submitted: ", formData);
  };
  const submitHandler = async (event) => {
    event.preventDefault();
    const newItem = {
      name: formData.DishName,
      image: formData.Image,
      price: formData.Price,
    };
    setTodaysMenuItems((prev) => ({
      ...prev,
      [activeSection]: [...prev[activeSection], newItem],
    }));
    // Reset form
    setFormData({
      DishName: "",
      Price: "",
      Image: "",
    });

    // Close modal
    setIsAddingItem(false);
    console.log("Form Submitted: ", newItem);

    try {
      const response = await fetch(`/api/menu/${todaysMenuItems}`, {
        method: "POST", 
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(itemData),
      });
      if (!response.ok) {
        throw new Error(`HTTP errrr`);
      }
    } catch (error) {
      console.error("POST Request failed", error);
    }
  };
  return (
    <div className="w-5xl py-5">
      {isAddingItem && (
        <div
          id="modal-overlay"
          className="rounded-lg border border-gray-700 flex fixed inset-0 bg-black/50 backdrop-blur-sm z-50 items-center justify-center"
        >
          <div className="flex flex-col bg-gray-800 p-5 w-fit  rounded-lg h-fit ">
            <div className="flex justify-between items-center mb-6">
              <div className="">
                <h3 className="font-bold text-xl">Add New {activeSection}</h3>
              </div>
              <div
                onClick={() => setIsAddingItem(false)}
                className="hover:cursor-pointer active:opacity-70"
              >
                <X />
              </div>
            </div>
            <div>
              <form className="space-y-2" onSubmit={submitHandler}>
                <div className="flex justify-between gap-x-6">
                  <div className="flex flex-col gap-y-2">
                    <label htmlFor="DishName" className="text-gray-300">
                      Dish Name
                    </label>
                    <input
                      type="text"
                      name="DishName"
                      id="DishName"
                      onChange={handleInputChange}
                      value={formData.DishName}
                      placeholder="Enter Dish Name"
                      className="bg-gray-700 p-3 rounded-md focus:outline-0"
                    />
                  </div>
                  <div className="flex flex-col gap-y-2">
                    <label htmlFor="Price" className="text-gray-300">
                      Price
                    </label>
                    <input
                      type="text"
                      name="Price"
                      onChange={handleInputChange}
                      value={formData.Price}
                      id="Price"
                      placeholder="Enter Price"
                      className="bg-gray-700 p-3 rounded-md focus:outline-0"
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-y-2">
                  <label htmlFor="Image" className="text-gray-300">
                    Image URL
                  </label>
                  <input
                    type="text"
                    name="Image"
                    onChange={handleInputChange}
                    value={formData.Image}
                    id="Image"
                    placeholder="Enter Image URL"
                    className="bg-gray-700 p-3 rounded-md focus:outline-0"
                  />
                </div>
                <div className="h-px w-full bg-gray-600 my-4"></div>
                <div className="space-x-3 float-right">
                  <button
                    className="bg-transparent border border-gray-700 p-3 rounded-md text-gray-300 hover:cursor-pointer active:opacity-70"
                    onClick={() => setIsAddingItem(false)}
                  >
                    Cancel
                  </button>
                  <button
                    className="bg-green-600 p-3 rounded-md text-gray-300 hover:cursor-pointer active:opacity-70"
                    type="submit"
                  >
                    Add {activeSection}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
      <div>
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Create New Menu</h1>
          <p className="text-gray-400">
            Manage student accounts and information
          </p>
        </div>
        <div>
          <div className="flex font-semibold w-fit  rounded-lg bg-gray-800 text-gray-400">
            {["Dishes", "Snacks", "Desserts"].map((section) => (
              <button
                key={section}
                onClick={() => setActiveSection(section)}
                className={`py-5 active:opacity-70 px-6 hover:cursor-pointer rounded-lg ${
                  activeSection === section ? `bg-[#22C39B] text-white` : ""
                }`}
              >
                {section}
              </button>
            ))}
          </div>
          <div className="flex flex-col bg-gray-800 border border-gray-700 p-6 rounded-lg mt-6">
            <div className="flex justify-between">
              <div>
                <p className="font-bold text-2xl">{activeSection}</p>
                <p className="text-gray-400">
                  {todaysMenuItems[activeSection].length} items in this
                  cateogory
                </p>
              </div>
              <div className="">
                <button
                  className="flex bg-green-600 py-3 hover:cursor-pointer active:opacity-70 gap-x-1 px-4 rounded-lg"
                  onClick={() => {
                    setIsAddingItem(true);
                  }}
                >
                  <Plus />
                  <span>Add {activeSection}</span>
                </button>
              </div>
            </div>
            <div className="h-px w-full my-6 bg-gray-700"></div>
            <div className="">
              {todaysMenuItems[activeSection].length > 0 &&
                todaysMenuItems[activeSection].map((item, index) => (
                  <div
                    className="border border-gray-700 flex p-3 rounded-xl items-center gap-x-4"
                    key={index}
                  >
                    <div>
                      <img
                        src={item.image}
                        alt=""
                        className="w-20 h-20 rounded-lg"
                      />
                    </div>
                    <div className="">
                      <p className="text-lg font-semibold">{item.name}</p>
                      <p className="text-gray-400">Rs {item.price}</p>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MenuManagement;
