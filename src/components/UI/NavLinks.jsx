import React from 'react';
import { NavLink } from "react-router-dom";

const Navlinks = ({ data, className, handleClick, userId = 0 }) => {
    return (
        <div className={className}>
            {data && data.map((item) => (
                <NavLink
                    key={item.title}
                    to={item.path.replace(':id', userId)}
                    end
                    className={({ isActive }) =>
                        `flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all duration-200 mt-1
                        ${isActive
                            ? 'bg-white/10 text-white border-l-4 border-[#695cfe] font-medium'
                            : 'text-white/60 hover:text-white hover:bg-white/5 border-l-2 border-transparent'
                        }`
                    }
                    onClick={() => handleClick && handleClick()}
                >
                    <item.icon className="w-4 h-4 shrink-0" />
                    <span>{item.title}</span>
                </NavLink>
            ))}
        </div>
    );
};

export default Navlinks;