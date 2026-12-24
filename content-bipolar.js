/* ===== EDITABLE CONTENT: Bipolar Disorder (Inside My Mind) =====
   mode "scored": Check shows only Correct!/Incorrect!; full feedback appears on the final results screen.
   "correct" is the index of the correct option (0 = first). */
window.CONTENT = window.CONTENT || {};
CONTENT.bipolar = {
title: "Inside My Mind: Bipolar Disorder",
mode: "scored",
ui: {
  waiting: "Select an answer, then press Check.",
  check: "Check", skip: "Skip Question", next: "Continue Experience",
  resultsTitle: "Your Learning Results", more: "Explore More Insights", restart: "Restart Simulation",
  disclaimer: "This experience is a fictional educational representation of selected experiences that may be associated with bipolar disorder. It does not represent every person's experience, provide a clinical diagnosis, or replace professional medical advice. Bipolar disorder affects individuals differently. Anyone concerned about their mental health should seek guidance from a qualified healthcare professional."
},
questions: [
 { text: "What is the most important symptom shown?",
   options: ["Ordinary tiredness after a busy day", "Decreased need for sleep with increased energy", "Fear of being alone", "Loss of interest in usual activities"], correct: 1,
   feedback: ["The scene illustrates reduced need for sleep alongside increased energy. One night alone is not enough to diagnose bipolar disorder."] },
 { text: "Which behaviour may indicate impulsivity?",
   options: ["Carefully planning a purchase", "Repeated unnecessary purchases without considering consequences", "Asking a friend for advice", "Completing one planned task"], correct: 1,
   feedback: ["Repeated spending without considering consequences may be impulsive or risky behaviour. It is not experienced by everyone."] },
 { text: "What do the changes in Layan's daily life suggest?",
   options: ["Possible consequences of impulsive behaviour", "Proof everyone with bipolar disorder has financial problems", "A normal part of every busy week", "A diagnosis by itself"], correct: 0,
   feedback: ["Impulsive decisions may affect finances and relationships. The scene does not establish a diagnosis."] },
 { text: "Which symptoms are represented?",
   options: ["Increased energy and decreased need for sleep", "Low mood, fatigue, and loss of interest", "Increased confidence and activity", "Racing thoughts only"], correct: 1,
   feedback: ["The scene represents possible depressive symptoms, including low mood, low energy and reduced interest."] },
 { text: "What is the most appropriate response when a friend expresses thoughts of self-harm?",
   options: ["Ignore the message and wait", "Tell them they are overreacting", "Ask directly about safety, listen without judgment, and help them access professional support", "Promise to keep it secret in every situation"], correct: 2,
   feedback: ["Ask a caring, direct safety question and listen without judgment. Help connect the person with professional support; seek urgent help if they may be in immediate danger."] }
],
insights: [
 { tab: "Definition & Symptoms", blocks: [
   { h: "What Is Bipolar Disorder?", p: ["A mental health disorder characterized by extreme mood changes that cause changes in energy and activity levels."], ul: ["Includes manic episodes (elevated mood and increased energy).", "Includes depressive episodes (low mood and decreased energy)."] },
   { h: "Types: Brief Overview", ul: ["<strong>Bipolar I disorder:</strong> defined by at least one manic episode. Depressive episodes may also occur but are not required for diagnosis.", "<strong>Bipolar II disorder:</strong> defined by at least one hypomanic episode and at least one major depressive episode, with no history of a manic episode."] },
   { h: "Manic Episode", ul: ["Increased energy.", "Decreased need for sleep.", "Racing thoughts.", "Excessive talking.", "Increased self-confidence.", "Impulsive or risky behaviors.", "Easily distracted."] },
   { h: "Depressive Episodes", ul: ["Persistent sadness.", "Loss of interest.", "Fatigue and low energy.", "Sleep disturbances.", "Difficulty concentrating.", "Feelings of guilt or worthlessness.", "Suicidal thoughts."] }
 ] },
 { tab: "Causes", blocks: [
   { h: "Causes", p: ["There is no single cause of bipolar disorder. Several factors may contribute to its development."] },
   { h: "Genetic Factors", p: ["Family history may increase the risk (e.g., having a close family member with bipolar disorder)."] },
   { h: "Biological Factors", p: ["Changes in brain function and brain chemicals may contribute (e.g., changes in neurotransmitter activity)."] },
   { h: "Psychological Factors", p: ["Psychological stress may influence symptoms (e.g., experiencing a highly stressful situation)."] },
   { h: "Environmental Factors", p: ["Stressful life events and sleep disturbances may trigger episodes in some people (e.g., lack of sleep or major life changes)."] }
 ] },
 { tab: "Treatment", blocks: [
   { h: "Treatment", ul: ["<strong>Mood stabilizers:</strong> control mood swings and prevent episodes.", "<strong>Antipsychotic medications:</strong> treat manic symptoms.", "<strong>Psychotherapy:</strong> helps manage emotions and develop coping skills.", "<strong>Regular sleep:</strong> helps prevent mood episodes.", "<strong>Family support:</strong> provides emotional and social support.", "<strong>Regular follow-up:</strong> monitors symptoms and treatment progress."] }
 ] },
 { tab: "Support & Safety", blocks: [
   { h: "Nursing Care of Bipolar Disorder", ul: ["<strong>Monitor mood:</strong> observe mood changes and behavior.", "<strong>Ensure safety:</strong> protect the patient from harmful behaviors.", "<strong>Promote sleep:</strong> maintain a regular sleep schedule.", "<strong>Medication adherence:</strong> encourage taking medications regularly and on time.", "<strong>Patient education:</strong> educate the patient and family about the disorder and treatment."] },
   { h: "Support & Communication", ul: ["Listen to the patient without judgment.", "Use calm and clear communication.", "Encourage expressing feelings.", "Involve family in the treatment plan.", "Reduce stress and avoid criticism.", "Encourage healthy social relationships."] },
   { h: "Safety Note", p: ["If someone has thoughts of suicide, cannot keep themselves safe, or is experiencing a severe mental health crisis, seek urgent local professional or emergency support. Do not leave someone alone if there is immediate danger."] }
 ] },
 { tab: "Myths", blocks: [
   { h: "Myth: Bipolar disorder is just ordinary mood swings.", p: ["<strong>Fact:</strong> It involves distinct mood episodes with changes in energy and activity that are more intense and persistent than everyday fluctuations."] },
   { h: "Myth: Everyone experiences the same pattern.", p: ["<strong>Fact:</strong> Symptoms, episode patterns, severity and timing vary."] },
   { h: "Myth: Mania always means feeling happy.", p: ["<strong>Fact:</strong> Mania can also involve irritability, agitation, racing thoughts and impaired judgment."] },
   { h: "Myth: A person with bipolar disorder cannot study, work or have relationships.", p: ["<strong>Fact:</strong> With appropriate care and support, many people pursue education, employment, relationships and meaningful goals."] },
   { h: "Myth: A video or one behaviour can diagnose bipolar disorder.", p: ["<strong>Fact:</strong> Diagnosis requires a qualified professional's assessment of symptoms, duration, history, functioning and other possible explanations."] }
 ] },
 { tab: "References", blocks: [
   { h: "References and Further Reading", ul: ["<a href=\"https://www.who.int/news-room/fact-sheets/detail/bipolar-disorder\" target=\"_blank\" rel=\"noopener\">World Health Organization (WHO) – Bipolar disorder</a>", "<a href=\"https://www.nimh.nih.gov/health/publications/bipolar-disorder\" target=\"_blank\" rel=\"noopener\">National Institute of Mental Health (NIMH) – Bipolar Disorder</a>", "<a href=\"https://www.nhs.uk/mental-health/conditions/bipolar-disorder/\" target=\"_blank\" rel=\"noopener\">National Health Service (NHS) – Bipolar disorder</a>"] }
 ] }
]};
