import { ChevronDown, LayoutGrid, MapPin } from "lucide-react";
import React from "react";

const Navbar2 = () => {
    return (
        <div className="border-t border-gray-200 py-2 hidden md:block">
            <div className="max-w-7xl mx-auto flex justify-between items-center">
                <div className="flex gap-7">
                    {/* Left button */}
                    <button className="border p-2 rounded-lg border-gray-300">
                        <LayoutGrid className="text-[#6c80d9]" />
                    </button>

                    {/* Navigation */}
                    <ul className="flex items-center gap-10 font-semibold text-lg text-gray-600">
                        <li className="cursor-pointer hover:text-[#6c80d9]">Home</li>

                        {/* Categories with dropdown */}
                        <li className="relative group">
                            {/* Trigger */}
                            <span className="cursor-pointer hover:text-[#6c80d9] flex items-center">
                                Categories <ChevronDown className="w-4 ml-1" />
                            </span>

                            {/* Dropdown */}
                            <div className="absolute left-0 top-full  hidden group-hover:block bg-white shadow-lg rounded-lg w-48 z-50">
                                <ul className="py-2 text-base font-normal text-gray-700">
                                    <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                                        Vegetables
                                    </li>
                                    <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                                        Fruits
                                    </li>
                                    <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                                        Bakery
                                    </li>
                                    <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                                        Cold Drinks
                                    </li>
                                </ul>
                            </div>
                        </li>

                        <li className="cursor-pointer hover:text-[#6c80d9]">Products</li>
                        <li className="cursor-pointer hover:text-[#6c80d9]">Pages</li>
                        <li className="cursor-pointer hover:text-[#6c80d9]">Blog</li>
                        <li className="cursor-pointer hover:text-[#6c80d9]">Offers</li>
                    </ul>
                </div>

                {/* Right location selector */}
                <div className="flex gap-2 text-gray-500 border-gray-300 border px-4 py-2 rounded-lg">
                    <MapPin className="text-[#6c80d9]" />
                    <select className="w-32 outline-none">
                        <option value="Surat">Surat</option>
                        <option value="Delhi">Delhi</option>
                        <option value="Rajkot">Rajkot</option>
                        <option value="Udaipur">Udaipur</option>
                    </select>
                </div>
            </div>
        </div>
    );
};

export default Navbar2;
