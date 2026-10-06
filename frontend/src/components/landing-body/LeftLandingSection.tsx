import {Quizzes} from "./Quizzes.tsx";
import {IdentificationGoals} from "./IdentificationGoals.tsx";
import {BadgeProgress} from "./BadgeProgress.tsx";
import ShimmerAttention from "@/Components/ShimmerAttention.tsx";

export const LeftLandingSection = () => {
    return (
        <section className={ "left-landing-section"}>
            <ShimmerAttention><Quizzes/></ShimmerAttention>
            <IdentificationGoals/>
            <BadgeProgress/>
        </section>
    )
}
