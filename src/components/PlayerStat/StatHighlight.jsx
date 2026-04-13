import React, {memo} from 'react';
import {COLORS} from "../../constants/AppConstants.js";

const StatHighlight = memo(({ label, value, icon, color }) => (
    <div className={`${COLORS[color]} border rounded-2xl p-5 flex flex-col items-center gap-2`}>
        <span className="text-2xl">{icon}</span>
        <span className="text-3xl font-black tabular-nums">{value}</span>
        <span className="text-[11px] text-white/40 uppercase tracking-widest text-center">{label}</span>
    </div>
));

export default StatHighlight;