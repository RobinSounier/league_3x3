import React, {memo} from 'react';

const ShootingBar = memo(({ label, made, attempted }) => {
    const calculatePct = (made, att) => (att > 0 ? ((made / att) * 100).toFixed(1) : "0.0");

    const percentage = calculatePct(made, attempted);
    const width = attempted > 0 ? Math.min((made / attempted) * 100, 100) : 0;

    return (
        <div className="space-y-2">
            <div className="flex justify-between items-baseline">
                <span className="text-sm text-white/70 font-medium">{label}</span>
                <div className="flex items-baseline gap-2">
                    <span className="text-xs text-white/30">{made}/{attempted}</span>
                    <span className="text-sm font-bold text-white tabular-nums">{percentage}%</span>
                </div>
            </div>
            <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                <div
                    className="h-full bg-linear-to-r from-blue-500 to-cyan-400 rounded-full transition-all duration-700 ease-out"
                    style={{ width: `${width}%` }}
                />
            </div>
        </div>
    );
});

export default ShootingBar;