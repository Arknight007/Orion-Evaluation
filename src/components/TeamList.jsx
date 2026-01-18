import React, { useState } from 'react';
import { Search, Users } from 'lucide-react';
import { teams } from '../data/mockTeams';
import '../styles/TeamList.css';

const TeamList = ({ onSelectTeam, selectedTeamId }) => {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredTeams = teams.filter(team =>
        team.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        team.project.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="team-list glass-panel animate-slide-up">
            <div className="team-list-header">
                <h2>TEAMS</h2>
                <div className="search-bar">
                    <Search size={18} className="search-icon" />
                    <input
                        type="text"
                        placeholder="Search teams..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>
            <div className="team-items">
                {filteredTeams.map((team) => (
                    <div
                        key={team.id}
                        className={`team-item ${selectedTeamId === team.id ? 'active' : ''}`}
                        onClick={() => onSelectTeam(team)}
                    >
                        <div className="team-info">
                            <h3>{team.name}</h3>
                            <p className="project-name">{team.project}</p>
                        </div>
                        <Users size={16} className="user-icon" />
                    </div>
                ))}
                {filteredTeams.length === 0 && (
                    <div className="no-results">No teams found.</div>
                )}
            </div>
        </div>
    );
};

export default TeamList;
