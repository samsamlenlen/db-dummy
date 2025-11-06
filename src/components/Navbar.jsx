import React from 'react';

const Navbar = () => {
  return (
    <nav className="bg-blue-600 text-white p-4 shadow-md mr-10 ml-[256px]">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-xl font-bold">Risk Management System</h1>
        <div className="flex items-center space-x-4">
          <button className="hover:bg-blue-700 px-3 py-1 rounded">Profile</button>
          <button className="hover:bg-blue-700 px-3 py-1 rounded">Logout</button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;