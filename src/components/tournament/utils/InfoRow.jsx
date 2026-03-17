import React from 'react';

const InfoRow = ({ icon, label, value }) => (
    <div className="flex items-start gap-3 py-3 border-b border-zinc-800/60 last:border-0">
        <span className="text-orange-400 mt-0.5 text-base w-5 shrink-0">{icon}</span>
        <div className="flex flex-col">
            <span className="text-zinc-500 text-xs uppercase tracking-wider mb-0.5">{label}</span>
            <span className="text-zinc-100 text-sm font-medium">{value}</span>
        </div>
    </div>
);

export default InfoRow;