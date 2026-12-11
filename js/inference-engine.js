window.PCInferenceEngine = {

    run: function (initialFacts, category) {

        const facts = new Set(initialFacts);
        const firedRules = [];
        const firedRuleIds = new Set();

        let changed = true;

        while (changed) {

            changed = false;

            for (const rule of window.PCKnowledgeBase) {

                if (rule.category !== category) {
                    continue;
                }

                if (firedRuleIds.has(rule.id)) {
                    continue;
                }

                const conditionsMatched = rule.conditions.every(
                    condition => facts.has(condition)
                );

                if (!conditionsMatched) {
                    continue;
                }

                firedRuleIds.add(rule.id);

                firedRules.push({
                    id: rule.id,
                    explanation: rule.explanation,
                    conditions: rule.conditions,
                    conclusion: rule.conclusion,
                    diagnosis: rule.diagnosis
                });

                if (!facts.has(rule.conclusion)) {
                    facts.add(rule.conclusion);
                    changed = true;
                }
            }
        }

        const diagnosisScores = {};

        for (const rule of firedRules) {

            const diagnosis = rule.diagnosis;

            if (!diagnosisScores[diagnosis]) {
                diagnosisScores[diagnosis] = {
                    diagnosis: diagnosis,
                    supportingRules: [],
                    explanations: []
                };
            }

            diagnosisScores[diagnosis].supportingRules.push(rule.id);
            diagnosisScores[diagnosis].explanations.push(rule.explanation);
        }

        const diagnoses = Object.values(diagnosisScores);

        diagnoses.sort((a, b) => {
            return b.supportingRules.length - a.supportingRules.length;
        });

        return {
            facts: Array.from(facts),
            firedRules: firedRules,
            diagnoses: diagnoses
        };
    }
};