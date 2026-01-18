import React, { useState, useEffect } from 'react';
import { Download, CloudUpload } from 'lucide-react';
import TeamList from './TeamList';
import EvaluationForm from './EvaluationForm';
import { teams } from '../data/mockTeams';
import { supabase } from '../lib/supabase';
import '../styles/EvaluatorDashboard.css';

const EvaluatorDashboard = () => {
    const [selectedTeam, setSelectedTeam] = useState(null);
    const [allScores, setAllScores] = useState({});
    const [isSyncing, setIsSyncing] = useState(false);

    // Load from local storage on mount
    useEffect(() => {
        const savedScores = localStorage.getItem('orion_hackathon_scores');
        if (savedScores) {
            setAllScores(JSON.parse(savedScores));
        }
    }, []);

    // Save to local storage whenever scores change
    useEffect(() => {
        localStorage.setItem('orion_hackathon_scores', JSON.stringify(allScores));
    }, [allScores]);

    const handleSaveScore = async (teamId, scores) => {
        // 1. Update Local State
        setAllScores(prev => ({
            ...prev,
            [teamId]: scores
        }));

        // 2. Sync to Supabase
        setIsSyncing(true);
        const team = teams.find(t => t.id === teamId);

        const total = (scores.innovation || 0) +
            (scores.feasibility || 0) +
            (scores.impact || 0) +
            (scores.googleTech || 0);

        try {
            const { error } = await supabase
                .from('evaluations')
                .upsert({
                    team_id: teamId,
                    team_name: team.name,
                    faculty_name: team.faculty,
                    innovation: scores.innovation,
                    feasibility: scores.feasibility,
                    impact: scores.impact,
                    google_tech: scores.googleTech,
                    total_score: total
                }, { onConflict: 'team_id' }); // Assuming we want one record per team for simplicity

            if (error) throw error;
            alert(`Score for ${team.name} saved & synced to cloud!`);
        } catch (err) {
            console.error('Supabase Sync Error:', err);
            alert(`Score saved locally, but cloud sync failed: ${err.message}`);
        } finally {
            setIsSyncing(false);
        }
    };

    const handleExportCSV = () => {
        const csvRows = [];
        const criteriaHeaders = [
            'Idea Innovation (15)',
            'Tech Feasibility (15)',
            'Impact (10)',
            'Google Tech (10)'
        ];
        csvRows.push(['Team ID', 'Team Name', 'Faculty', 'Project', ...criteriaHeaders, 'Total Score (50)']);

        teams.forEach(team => {
            const scores = allScores[team.id] || {};
            const innovation = scores.innovation || 0;
            const feasibility = scores.feasibility || 0; // Note: id changed in Form, ensuring consistency
            const impact = scores.impact || 0;
            const googleTech = scores.googleTech || 0;

            const total = innovation + feasibility + impact + googleTech;

            csvRows.push([
                team.id,
                `"${team.name}"`,
                `"${team.faculty}"`,
                `"${team.project}"`,
                innovation,
                feasibility,
                impact,
                googleTech,
                total
            ]);
        });

        const csvContent = "data:text/csv;charset=utf-8," + csvRows.map(e => e.join(",")).join("\n");
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "orion_evaluation_results.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="dashboard-container">
            <div className="dashboard-controls">
                <button className="btn-export" onClick={handleExportCSV}>
                    <Download size={18} /> Export Results (CSV)
                </button>
            </div>
            <div className="dashboard-content">
                <div className="sidebar">
                    <TeamList
                        selectedTeamId={selectedTeam?.id}
                        onSelectTeam={setSelectedTeam}
                    />
                </div>
                <div className="main-area">
                    <EvaluationForm
                        selectedTeam={selectedTeam}
                        onSaveScore={handleSaveScore}
                        initialScores={selectedTeam ? allScores[selectedTeam.id] : null}
                    />
                </div>
            </div>
        </div>
    );
};

export default EvaluatorDashboard;
