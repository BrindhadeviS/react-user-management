import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';

const AllUsers = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    async function fetchUsers() {
      try {
        const response = await fetch(
          "https://69a7dbeb2cd1d0552691e06e.mockapi.io/userData"
        );
        const dataFromServer = await response.json();
        setData(dataFromServer);
      } catch (error) {
        console.log(error);
      }
    }

    fetchUsers();
  }, []);

  async function deleteUser(id) {
    try {
      await fetch(
        `https://69a7dbeb2cd1d0552691e06e.mockapi.io/userData/${id}`,
        {
          method: "DELETE"
        }
      );

      //! Toast for user deleted
      toast.success("🗑 User deleted Successfully!");      

      setData((prevData) => 
        prevData.filter((user) => user.id !== id)
      );
    } catch (error) {
      toast.error("⚠ Something went wrong!")
      console.log(error);
    }
  }

return (
  <div className="max-w-6xl mx-auto">
    <h1 className="text-3xl font-bold text-center mb-8">
      All Users
    </h1>

    {data ? (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {data.map((user) => (
          <div
            key={user.id}
            className="bg-white rounded-xl shadow-md p-5 text-center"
          >
            <img
              src={user.avatar}
              alt={user.name}
              className="w-32 h-32 mx-auto rounded-full object-cover border-4 border-[#7E8E97]"
            />

            <h2 className="mt-4 text-xl font-semibold text-gray-800">
              {user.name}
            </h2>

            <button
              onDoubleClick={() => deleteUser(user.id)}
              className="mt-4 bg-[#2C3335] text-white px-4 py-2 rounded-lg hover:bg-[#7E8E97] transition"
            >
              Delete User
            </button>
          </div>
        ))}
      </div>
    ) : (
      <h2 className="text-center text-xl">Loading...</h2>
    )}
  </div>
);
};

export default AllUsers;