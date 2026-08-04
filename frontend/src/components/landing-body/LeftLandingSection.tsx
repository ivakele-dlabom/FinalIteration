import React from 'react';
import {Quizzes} from "./Quizzes.tsx";
import {IdentificationGoals} from "./IdentificationGoals.tsx";
import {BadgeProgress} from "./BadgeProgress.tsx";

export const LeftLandingSection = () => {
    return (
        <section className={ "left-landing-section"}>
            <Quizzes/>
            <IdentificationGoals/>
            <BadgeProgress/>
        </section>
    )
}
