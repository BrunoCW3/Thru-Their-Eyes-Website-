/* ===== EDITABLE CONTENT: Schizophrenia =====
   Every question and every feedback is its own text element, even when repeated.
   Each string in a feedback list is one paragraph. Use double quotes around strings. */
window.CONTENT = window.CONTENT || {};
CONTENT.schizophrenia = {
title: "Schizophrenia Experience",
mode: "feedback",
image: "images/schizophrenia-sim.jpg",
imageAlt: "A young man sitting on a sofa in a dim, purple-lit room, surrounded by blurred versions of himself in distress",
ui: {
  waiting: "Choose an answer to see feedback here.",
  next: "Continue Experience",
  resultsTitle: "Your Results",
  resultsSub: "You completed the Schizophrenia experience. Here is feedback on your final response:",
  more: "Explore More Insights",
  restart: "Restart Experience",
  disclaimer: "This experience is a fictional educational representation of selected experiences that may be associated with schizophrenia. It does not represent every person's experience, provide a clinical diagnosis, or replace professional medical advice. Schizophrenia affects individuals differently, and anyone concerned about their mental health should seek guidance from a qualified healthcare professional."
},
questions: [
 { text: "What might the character be experiencing right now?",
   options: ["Fear and uncertainty.", "Confusion about what he saw.", "A feeling of being watched."],
   feedback: [
     "All three responses may describe aspects of what a person with schizophrenia experiences.",
     "Experiences differ from person to person, and there are no wrong answers here. The goal is reflection, not a test of clinical knowledge.",
     "Some people experience hallucinations or very convincing fears, but not everyone with schizophrenia does."
   ] },
 { text: "How could hearing a voice like this affect someone's sense of safety?",
   options: ["It could make them feel frightened.", "It could make it difficult for them to relax.", "It could make them suspicious of their surroundings."],
   feedback: [
     "All three responses may describe aspects of what a person with schizophrenia experiences.",
     "Experiences differ from person to person, and there are no wrong answers here. The goal is reflection, not a test of clinical knowledge.",
     "Some people experience hallucinations or very convincing fears, but not everyone with schizophrenia does."
   ] },
 { text: "What is the difference between what the character knows and what he believes happened?",
   options: ["He knows that he is worried about his money.", "He believes someone entered his home.", "The scene proves that someone entered his home and stole the money."],
   feedback: [
     "All three responses may describe aspects of what a person with schizophrenia experiences.",
     "Experiences differ from person to person, and there are no wrong answers here. The goal is reflection, not a test of clinical knowledge.",
     "Some people experience hallucinations or very convincing fears, but not everyone with schizophrenia does."
   ] },
 { text: "What might make it difficult for the character to feel reassured?",
   options: ["The fear feels convincing to him.", "He is trying to understand what happened.", "He may find it difficult to trust his own interpretation of events."],
   feedback: [
     "All three responses may describe aspects of what a person with schizophrenia experiences.",
     "Experiences differ from person to person, and there are no wrong answers here. The goal is reflection, not a test of clinical knowledge.",
     "Some people experience hallucinations or very convincing fears, but not everyone with schizophrenia does."
   ] },
 { text: "Which response is most supportive?",
   options: ["“You're imagining everything. Stop it.”", "“I can hear that you're frightened. I'm here with you. Let's work through what support you need.”", "“You should be scared. Someone is definitely watching you.”"],
   /* Custom feedback for question 5: A, B or C depending on the answer chosen */
   feedback: {
     A: [
       "Telling someone they are imagining everything, or to stop, can dismiss what they are going through. Throughout this experience, the fear feels real and convincing to the character, so this kind of response may leave him feeling more alone.",
       "A more supportive approach acknowledges the fear without arguing about what is real, listens calmly and avoids judgment.",
       "Remember that people with schizophrenia have very different experiences, and support can make a meaningful difference."
     ],
     B: [
       "This is the most supportive response. It acknowledges the person's emotions without dismissing them and without confirming something that has not been established.",
       "As the experience showed, an observation and the interpretation of it are not always the same thing. It is possible to validate someone's fear without agreeing that the feared event actually happened.",
       "Listening calmly, avoiding judgment and helping the person reach appropriate support can help them feel less alone."
     ],
     C: [
       "Agreeing that someone is definitely being watched may feel like validation, but it confirms something that has not been established and can strengthen a fear that is already overwhelming.",
       "Throughout this experience, the scenes did not prove that anything actually happened. A supportive response acknowledges the person's fear while staying calm and honest.",
       "Listening without judgment and helping the person reach appropriate support can help them feel less alone."
     ]
   } }
],
insights: [
 { tab: "Definition & Symptoms", blocks: [
   { h: "What Is Schizophrenia?", p: ["Schizophrenia is a serious mental health condition that affects how a person thinks, perceives reality, experiences emotions and relates to other people. It can make it difficult to distinguish between certain experiences and external reality."],
     ul: ["It can affect perception, thinking, emotions and behaviour.", "Experiences vary between individuals.", "Treatment and support can help people manage the condition."] },
   { h: "Hallucinations", p: ["Experiencing something through the senses that is not present in the external environment."], ul: ["Hearing sounds or voices.", "Seeing things that others do not see.", "Feeling unusual sensations.", "Smells or tastes that others do not perceive."] },
   { h: "Delusions", p: ["Strongly held beliefs that are not supported by reality and are not easily changed by contradictory evidence. One possible type is a persecutory delusion: believing that someone is trying to harm, follow, monitor or threaten the person."] },
   { h: "Disorganized Thinking and Speech", p: ["Some people have difficulty organizing their thoughts, which may affect how they communicate."], ul: ["Difficulty keeping a conversation organized.", "Moving between unrelated topics.", "Difficulty expressing thoughts clearly."] },
   { h: "Negative Symptoms", p: ["A reduction or absence of certain normal behaviours or emotional expressions. These are not laziness or a lack of interest in life; they may be part of the condition."], ul: ["Reduced motivation.", "Reduced emotional expression.", "Reduced interest in social interactions.", "Speaking less than usual."] },
   { h: "Cognitive Difficulties", p: ["These may make studying, working or completing everyday activities more challenging."], ul: ["Attention and concentration.", "Working memory.", "Processing information."] },
   { h: "Important Educational Note", p: ["Symptoms differ between individuals and not every person experiences all of them. This experience illustrates only selected possible experiences."] }
 ] },
 { tab: "Causes", blocks: [
   { h: "What Causes Schizophrenia?", p: ["There is no single cause. Research suggests the condition may develop through a combination of factors."] },
   { h: "Genetic Factors", p: ["A family history may increase the likelihood of developing the condition, but it does not mean someone will automatically develop it."] },
   { h: "Biological Factors", p: ["Differences in brain development, brain function and certain biological processes may contribute."] },
   { h: "Environmental Factors", p: ["Some life experiences and circumstances may contribute to risk and interact with genetic and biological influences."] },
   { h: "Important", p: ["Schizophrenia is not caused by one simple event, personal weakness or a lack of willpower."] }
 ] },
 { tab: "Treatment", blocks: [
   { h: "Treatment and Support", p: ["Schizophrenia can be managed through different forms of treatment and support, tailored to the individual's needs."] },
   { h: "Medication", p: ["Antipsychotic medication may help reduce certain symptoms, including hallucinations and delusions. Medication decisions should always be made with qualified healthcare professionals."] },
   { h: "Psychological Therapies", p: ["These may help people understand their experiences, develop coping strategies and manage the impact of symptoms."] },
   { h: "Family Education and Support", p: ["Family members and trusted people can play an important role. Education helps them understand the condition and respond in supportive ways."] },
   { h: "Social and Rehabilitation Support", p: ["Support with education, employment, daily activities and social relationships helps people work towards their personal goals."] }
 ] },
 { tab: "Myths", blocks: [
   { h: "Myth 1: Schizophrenia means having multiple personalities.", p: ["<strong>Fact:</strong> Schizophrenia is not the same as dissociative identity disorder. It primarily affects perception, thinking and the interpretation of reality."] },
   { h: "Myth 2: Everyone with schizophrenia hears voices.", p: ["<strong>Fact:</strong> Not everyone experiences hallucinations. Symptoms vary between individuals."] },
   { h: "Myth 3: People with schizophrenia are automatically dangerous.", p: ["<strong>Fact:</strong> A diagnosis does not automatically make someone dangerous. People with schizophrenia are individuals and should not be defined by stereotypes."] },
   { h: "Myth 4: Schizophrenia cannot be treated.", p: ["<strong>Fact:</strong> It can be treated and managed. With appropriate treatment and support, many people can improve their quality of life, pursue education and work, and maintain relationships."] },
   { h: "Myth 5: People with schizophrenia cannot live meaningful lives.", p: ["<strong>Fact:</strong> A diagnosis does not define a person's future or abilities. People with schizophrenia can have goals, relationships, interests and careers."] }
 ] },
 { tab: "Assessment", blocks: [
   { h: "Assessment", p: ["Diagnosis is made by a qualified mental health professional who considers symptoms, their duration and severity, medical and psychiatric history, daily functioning and other possible causes. No single blood test or brain scan confirms schizophrenia, and a single symptom or unusual belief is not enough for a diagnosis."] },
   { h: "DSM-5 Criterion A: Characteristic Symptoms", p: ["At least two of the following present for a significant portion of time during a 1-month period. At least one must be delusions, hallucinations or disorganized speech."], ul: ["Delusions.", "Hallucinations.", "Disorganized speech.", "Grossly disorganized or catatonic behaviour.", "Negative symptoms (e.g., reduced emotional expression or lack of motivation)."] },
   { h: "Criterion B: Social or Occupational Dysfunction", p: ["Significant impairment in work or education, relationships or self-care."] },
   { h: "Criterion C: Duration", p: ["Continuous signs of the disturbance persist for at least 6 months, including at least 1 month of active-phase symptoms."] },
   { h: "Criterion D: Exclusion of Mood Disorders", p: ["Schizoaffective disorder and depressive or bipolar disorder with psychotic features have been ruled out."] },
   { h: "Criterion E: Substance and Medical Conditions", p: ["The disturbance is not caused by drugs, medications, alcohol, other substances or another medical condition."] },
   { h: "Criterion F: Relationship to Autism Spectrum Disorder", p: ["If there is a history of autism spectrum disorder, additional prominent delusions or hallucinations must be present for at least 1 month."] }
 ] },
 { tab: "Support & Safety", blocks: [
   { h: "Nursing Care of a Person with Schizophrenia", ul: ["Build a therapeutic relationship based on respect, patience and trust.", "Assess mental status, symptoms and changes in behaviour.", "Promote patient safety and assess risks when necessary.", "Use simple, clear and calm communication.", "Avoid arguing about delusions or confirming them as facts.", "Acknowledge the patient's feelings.", "Encourage medication adherence and explain possible side effects.", "Promote healthy habits: good sleep, proper nutrition, personal hygiene and daily activities.", "Involve family members with the patient's consent.", "Educate the patient about symptoms and relapse warning signs.", "Encourage regular follow-up appointments."] },
   { h: "Supportive Communication", ul: ["Listen calmly and respectfully using short, clear sentences.", "Acknowledge feelings without confirming unverified beliefs.", "Avoid criticism, blame, ridicule or confrontation.", "Ask what kind of support they need.", "Encourage professional treatment and follow-up.", "Respect dignity, privacy, choices and independence."] },
   { h: "Safety and When to Seek Help", ul: ["Seek professional assessment when experiencing hallucinations, delusions, disorganized thinking or significant changes in daily functioning.", "Seek urgent help if the person may harm themselves or others, cannot maintain immediate safety, or is in a severe crisis."], p: ["In immediate danger: do not leave the person alone if it is safe to stay, contact local emergency services, stay calm, avoid judgment and help them access mental health care."] }
 ] },
 { tab: "References", blocks: [
   { h: "References and Further Reading", ul: ["<a href=\"https://www.who.int/news-room/fact-sheets/detail/schizophrenia\" target=\"_blank\" rel=\"noopener\">World Health Organization (WHO) – Schizophrenia</a>", "<a href=\"https://www.nimh.nih.gov/health/topics/schizophrenia\" target=\"_blank\" rel=\"noopener\">National Institute of Mental Health (NIMH) – Schizophrenia</a>", "<a href=\"https://www.nhs.uk/mental-health/conditions/schizophrenia/overview/\" target=\"_blank\" rel=\"noopener\">National Health Service (NHS) – Schizophrenia</a>"] }
 ] }

]};
