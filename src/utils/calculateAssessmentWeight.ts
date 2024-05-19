export const calculateWeightedTotalScore = ({
    fluency,
    clarity,
    comprehension,
}: {
    fluency: number;
    clarity: number;
    comprehension: number;
}) => {
    const fluencyWeight = 1;
    const clarityWeight = 1;
    const comprehensionWeight = 1;

    const weightedTotalScore =
        (fluency * fluencyWeight +
            clarity * clarityWeight +
            comprehension * comprehensionWeight) /
        3;

    return Number(weightedTotalScore.toFixed());
};
