import React from "react";

const CustomInput = ({ label, state, type, placeholder = "", callable }) => {
    return (
        <div className="mb-5">
            <label className="block text-white font-semibold mb-2 text-sm">
                {label}
            </label>
            <input
                type={type}
                className="w-full px-4 py-3 rounded-lg bg-[#2a2a2a] border border-white text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500 transition duration-200"
                placeholder={placeholder}
                value={state}
                onChange={callable}
            />
        </div>
    );
};

export default CustomInput;