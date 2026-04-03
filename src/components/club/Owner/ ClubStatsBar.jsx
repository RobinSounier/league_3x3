import React from 'react';
import Stat from "./Stat.jsx"

const ClubStatsBar = ({ club }) => {
    return (
        <div className="grid grid-cols-3 gap-4 mb-6">
            <Stat label="Équipes" value={club.teams?.length ?? 0} />
            <Stat label="Tournois" value={club.tournaments?.length ?? 0} />
            <Stat label="Membres" value={club.owner?.length ?? 0} />
        </div>
    );
};

export default ClubStatsBar;