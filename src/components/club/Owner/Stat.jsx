import React from 'react';

const Stat = ({ label, value })  => {
    return (
        <div className="flex flex-col bg-white/5 border border-white/10 rounded-xl px-5 py-4">
            <span className="text-xs text-white/40 uppercase tracking-widest mb-1">{label}</span>
            <span className="text-2xl font-medium text-white">{value}</span>
        </div>
    );
};

export default Stat;