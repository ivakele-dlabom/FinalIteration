import React from 'react'
import "./Quizzes.css";
import BirdIcon from "../../assets/gemini-svg.svg";

export const BadgeProgress = () => {
    const badge = {
        name: "Feather finder",
        current: 7,
        total: 10,
        unit: "Birds spotted",
    };
    return (
        <section className="progress-section">
            <h2 className="progress-heading">Badge Progress</h2>
            <hr className="divider"/>
            <div className="badge-row">
          <span className="badge-icon" role="img" aria-label="Bird badge">
              <img src={BirdIcon} alt={"bird icon"}/>
          </span>
                <span className="badge-name">{badge.name}</span>
            </div>
            <p className="badge-progress-text">
                {badge.current}/{badge.total} {badge.unit}
            </p>
        </section>
    )
}
