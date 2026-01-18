import React, { useState, useEffect } from 'react';
import { Save, RefreshCw, Award } from 'lucide-react';
import '../styles/EvaluationForm.css';

const CRITERIA = [
    { id: 'innovation', label: 'How good/innovative is the idea', max: 15 },
    { id: 'feasibility', label: 'Technical Feasibility of Implementation', max: 15 },
    { id: 'impact', label: 'Potential for Impact (of solution)', max: 10 },
    { id: 'googleTech', label: 'Use of Google Technology', max: 10 },
];

const EvaluationForm = ({ selectedTeam, onSaveScore, initialScores }) => {
    const [scores, setScores] = useState(
        initialScores || CRITERIA.reduce((acc, curr) => ({ ...acc, [curr.id]: 0 }), {})
    );

    useEffect(() => {
        if (initialScores) {
            setScores(initialScores);
        } else {
            // Reset when team changes if no existing score
            setScores(CRITERIA.reduce((acc, curr) => ({ ...acc, [curr.id]: 0 }), {}));
        }
    }, [selectedTeam, initialScores]);

    const handleScoreChange = (id, value, max) => {
        let numValue = parseInt(value) || 0;
        if (numValue < 0) numValue = 0;
        if (numValue > max) numValue = max;

        setScores(prev => ({ ...prev, [id]: numValue }));
    };

    const totalScore = Object.values(scores).reduce((a, b) => a + b, 0);

    if (!selectedTeam) {
        return (
            <div className="evaluation-form empty-state glass-panel animate-fade-in">
                <Award size={48} className="empty-icon" />
                <h2>Select a Team to Evaluate</h2>
                <p>Choose a team from the list on the left to start grading.</p>
            </div>
        );
    }

    return (
        <div className="evaluation-form glass-panel animate-slide-up">
            <div className="form-header">
                <div>
                    <h2>{selectedTeam.name}</h2>
                    <p className="project-title">{selectedTeam.project}</p>
                    <div className="faculty-badge">
                        <span className="faculty-label">Mentor:</span> {selectedTeam.faculty}
                    </div>
                </div>
                <div className="total-score-badge">
                    <span className="score-label">TOTAL</span>
                    <span className="score-value">{totalScore}</span>
                    <span className="score-max">/ 50</span>
                </div>
            </div>

            <div className="criteria-list">
                {CRITERIA.map((criterion) => (
                    <div key={criterion.id} className="criteria-item">
                        <div className="criteria-label">
                            <label>{criterion.label}</label>
                            <span className="max-points">Max: {criterion.max}</span>
                        </div>
                        <div className="input-container">
                            <input
                                type="number"
                                min="0"
                                max={criterion.max}
                                value={scores[criterion.id] || ''}
                                placeholder="0"
                                onChange={(e) => handleScoreChange(criterion.id, e.target.value, criterion.max)}
                                className="number-input large-input"
                            />
                        </div>
                    </div>
                ))}
            </div>

            <div className="form-actions">
                <button className="btn btn-secondary" onClick={() => setScores(CRITERIA.reduce((acc, curr) => ({ ...acc, [curr.id]: 0 }), {}))}>
                    <RefreshCw size={18} /> Reset
                </button>
                <button className="btn btn-primary" onClick={() => onSaveScore(selectedTeam.id, scores)}>
                    <Save size={18} /> Save Evaluation
                </button>
            </div>
        </div>
    );
};

export default EvaluationForm;
