import React, {memo} from 'react';

const GameStatRow = memo(({ icon, label, value, avg }) => (
    <div className="flex items-center justify-between py-3 border-b border-white/5 last:border-0">
        <div className="flex items-center gap-3">
            <span className="text-lg">{icon}</span>
            <span className="text-sm text-white/70">{label}</span>
        </div>
        <div className="flex items-baseline gap-3">
            <span className="text-xs text-white/30">moy. {avg}</span>
            <span className="text-white font-bold tabular-nums text-base">{value}</span>
        </div>
    </div>
));
export default GameStatRow;