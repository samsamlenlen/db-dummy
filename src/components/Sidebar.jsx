import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/Logo PNM Pemodalan Nasional Madani.png';

const Sidebar = () => {
    return (
        <div className="bg-white text-white w-64 p-4">
            <div className="mb-1">
                <img src={logo} alt="PNM Pemodalan Nasional Madani" className="ml-2 object-contain size-[150px] mt-[-90px] fixed" />
                {/* <p className="text-gray-400 text-sm mt-2">Risk Management System</p> */}
            </div>

            <nav>
                <ul className="space-y-2 fixed mt-24 w-60">
                    <li>
                        <Link to="/" className="block py-2 px-4 rounded hover:bg-blue-400 text-black">
                            Dashboard
                        </Link>
                    </li>
                    <li>
                        <Link to="/risk-form" className="block py-2 px-4 rounded hover:bg-blue-400 text-black">
                            Risk Form
                        </Link>
                    </li>
                    <li>
                        <Link to="/report" className="block py-2 px-4 rounded hover:bg-blue-400 text-black">
                            Report
                        </Link>
                    </li>
                    <li>
                        <Link to="/settings" className="block py-2 px-4 rounded hover:bg-blue-400 text-black">
                            Settings
                        </Link>
                    </li>
                </ul>
            </nav>
        </div>
    );
};

export default Sidebar;