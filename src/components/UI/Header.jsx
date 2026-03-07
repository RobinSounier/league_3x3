import React from 'react';

const Header = ({p, h1}) => {
    return (
        <div className="px-8 py-5 border-b border-white/10 flex items-center gap-4 bg-[#18191a] w-auto" >
            <div>
                <p className="text-[10px] text-[#695cfe] uppercase tracking-[4px] mb-1">{p}</p>
                <h1
                    className="text-white uppercase text-2xl leading-none"
                    style={{fontFamily: 'Impact, Arial Black, sans-serif', letterSpacing: '-0.5px'}}
                >
                    {h1}
                </h1>
            </div>
        </div>
    );
};

export default Header;