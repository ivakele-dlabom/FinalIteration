import React from 'react'
import "./Quizzes.css"

export const IdentificationGoals = () => {
    const identificationGoals = [
        { label: "Birds", current: 9, total: 20 },
        { label: "Mammals", current: 3, total: 5 },
        { label: "Reptiles", current: 0, total: 5 },
    ];
    return (
        <section className="progress-section">
            <h2 className="progress-heading">Identification Goals</h2>
            <hr className="divider"/>
            <ul className="goal-list">
                {identificationGoals.map((goal) => (
                    <li className="goal-row" key={goal.label}>
                        <span className="goal-label">{goal.label}</span>
                        <span className="goal-value">
                {goal.current}/{goal.total}
              </span>
                    </li>
                ))}
            </ul>
        </section>
    )
}
