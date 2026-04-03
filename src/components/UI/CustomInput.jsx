import React from "react";

const CustomInput = ({ label, state, type, placeholder = "", callable }) => {
    return (
        <div className="mb-5">
            <label className="block text-white/50 mb-1 text-sm">
                {label}
            </label>
            <input
                type={type}
            className="w-full px-2 py-2 rounded-lg bg-[#2a2a2a] border border-white/15 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-700 transition duration-200"
                placeholder={placeholder}
                value={state}
                onChange={callable}
            />
        </div>
    );
};

export default CustomInput;