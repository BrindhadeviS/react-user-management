import React, { useState } from 'react'
import toast from 'react-hot-toast';

const NewUser = () => {

  const [newData, setNewData] = useState({
    name: "",
    avatar: ""
  });

  function handleInput(e) {
    setNewData({
      ...newData,
      [e.target.name]: e.target.value
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (newData.name && newData.avatar) {

      const response = await fetch(
        "https://69a7dbeb2cd1d0552691e06e.mockapi.io/userData",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(newData)
        }
      );

      const data = await response.json();
      console.log(data);

      //! Toast for user added 
      toast.success("🎉 User added Successfully!");
      
      setNewData({
        name: "",
        avatar: ""
      });
    }
  }

  return (
  <div className="flex justify-center items-center mt-10">
    <form
      onSubmit={handleSubmit}
      className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md"
    >
      <h1 className="text-3xl font-bold text-center mb-6">
        Add New User
      </h1>

      <div className="mb-4">
        <label className="block mb-2 font-medium">
          Name
        </label>

        <input
          type="text"
          placeholder="Enter user name"
          name="name"
          value={newData.name}
          onChange={handleInput}
          className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#7E8E97]"
        />
      </div>

      <div className="mb-6">
        <label className="block mb-2 font-medium">
          Avatar URL
        </label>

        <input
          type="text"
          placeholder="Enter image URL"
          name="avatar"
          value={newData.avatar}
          onChange={handleInput}
          className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#7E8E97]"
        />
      </div>

      <button
        type="submit"
        className="w-full bg-[#2C3335] text-white py-3 rounded-lg hover:bg-[#7E8E97] transition"
      >
        Add User
      </button>
    </form>
  </div>
);
}

export default NewUser