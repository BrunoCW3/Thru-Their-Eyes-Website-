/* ===== EDITABLE CONTENT: PTSD (educational content only, no questions yet) =====
   mode "edu": the PTSD card opens the educational section directly. */
window.CONTENT = window.CONTENT || {};
CONTENT.ptsd = {
title: "Post-Traumatic Stress Disorder (PTSD)",
mode: "edu",
ui: { disclaimer: "This content is educational only. It does not provide a clinical diagnosis or replace professional medical advice. Anyone concerned about their mental health should seek guidance from a qualified healthcare professional." },
insights: [
 { tab: "Definition & Symptoms", blocks: [
   { h: "What Is PTSD?", p: ["PTSD is a trauma- and stressor-related disorder that may develop after exposure to actual or threatened death, serious injury, or sexual violence."], ul: ["It can affect thoughts, emotions, memory, sleep, relationships and daily functioning.", "Not everyone exposed to trauma develops PTSD.", "Symptoms and recovery experiences differ between individuals."] },
   { h: "A. Intrusion Symptoms", ul: ["Recurrent, involuntary, distressing memories.", "Distressing dreams related to the traumatic event.", "Flashbacks or dissociative reactions.", "Intense psychological distress when exposed to reminders.", "Physical reactions to reminders (e.g., sweating, racing heart)."] },
   { h: "B. Avoidance", ul: ["Avoiding distressing memories, thoughts or feelings.", "Avoiding people, places, conversations, activities, objects or situations that are reminders."] },
   { h: "C. Negative Alterations in Cognition and Mood", ul: ["Difficulty remembering an important part of the event.", "Persistent negative beliefs about oneself, others or the world.", "Distorted thoughts about the cause or consequences of the event; self-blame or blaming others.", "Persistent fear, horror, anger, guilt or shame.", "Reduced interest in important activities.", "Feeling detached or distant from others.", "Difficulty experiencing positive emotions."] },
   { h: "D. Alterations in Arousal and Reactivity", ul: ["Irritability or angry outbursts.", "Reckless or self-destructive behaviour.", "Hypervigilance.", "Exaggerated startle response.", "Difficulty concentrating.", "Sleep disturbance."] }
 ] },
 { tab: "Assessment", blocks: [
   { h: "DSM-5 Diagnostic Criteria", p: ["Criteria for individuals older than 6 years, listed in the original A–H order. Diagnosis is made by a qualified mental health professional."] },
   { h: "Criterion A: Exposure to Trauma", p: ["Exposure to actual or threatened death, serious injury or sexual violence through one or more of the following:"], ul: ["Directly experiencing the traumatic event.", "Witnessing the event in person as it occurred to others.", "Learning that the event occurred to a close family member or close friend (if death is involved, it must have been violent or accidental).", "Repeated or extreme exposure to aversive details of traumatic events, usually through professional duties."], },
   { h: "Note on Criterion A", p: ["Exposure through electronic media, television, movies or pictures does not count unless work-related."] },
   { h: "Criterion B: Intrusion Symptoms (at least 1)", ul: ["Recurrent, involuntary, intrusive distressing memories.", "Recurrent distressing dreams related to the event.", "Dissociative reactions (e.g., flashbacks).", "Intense or prolonged psychological distress at exposure to reminders.", "Marked physiological reactions to reminders."] },
   { h: "Criterion C: Avoidance (at least 1)", ul: ["Avoidance of distressing memories, thoughts or feelings related to the event.", "Avoidance of external reminders (people, places, conversations, activities, objects or situations)."] },
   { h: "Criterion D: Negative Cognition and Mood (at least 2)", ul: ["Inability to remember an important aspect of the event (usually due to dissociative amnesia).", "Persistent and exaggerated negative beliefs or expectations about oneself, others or the world.", "Persistent, distorted thoughts about the cause or consequences of the event, leading to self-blame or blame of others.", "Persistent negative emotional state (e.g., fear, horror, anger, guilt or shame).", "Markedly diminished interest or participation in significant activities.", "Feelings of detachment or estrangement from others.", "Persistent inability to experience positive emotions."] },
   { h: "Criterion E: Arousal and Reactivity (at least 2)", ul: ["Irritable behaviour and angry outbursts.", "Reckless or self-destructive behaviour.", "Hypervigilance.", "Exaggerated startle response.", "Problems with concentration.", "Sleep disturbance."] },
   { h: "Criterion F: Duration", p: ["Symptoms in Criteria B, C, D and E last for more than 1 month."] },
   { h: "Criterion G: Clinical Significance", p: ["Symptoms cause clinically significant distress or impairment in social, occupational or other important areas of functioning."] },
   { h: "Criterion H: Exclusion", p: ["Symptoms are not attributable to the physiological effects of a substance (e.g., medication or alcohol) or another medical condition."] },
   { h: "Assessment", ul: ["Assess the person's trauma history.", "Identify PTSD symptoms and their severity.", "Assess symptom duration and frequency.", "Evaluate mental health and daily functioning.", "Assess social support and coping methods.", "Rule out other medical or psychiatric conditions."] }
 ] },
 { tab: "Causes", blocks: [
   { h: "Causes and Risk Factors", ul: ["Severity, duration and repetition of the traumatic event.", "Previous exposure to trauma.", "Previous mental health difficulties.", "Limited social support.", "Ongoing stress or unsafe circumstances after the event.", "Individual, biological, psychological and social factors."], p: ["<strong>Important:</strong> PTSD is not a sign of weakness or personal failure."] }
 ] },
 { tab: "Treatment", blocks: [
   { h: "Psychological Treatment", ul: ["Trauma-focused Cognitive Behavioural Therapy (TF-CBT).", "Cognitive Processing Therapy (CPT).", "Prolonged Exposure (PE).", "Eye Movement Desensitization and Reprocessing (EMDR)."] },
   { h: "Medication", ul: ["Selected antidepressant medications may be prescribed.", "Medication choice depends on symptoms, history, benefits and risks.", "Medication must be managed by a qualified healthcare professional."] },
   { h: "Additional Support", ul: ["Regular follow-up and individualized treatment goals.", "Support for sleep and daily routines.", "Treatment of co-occurring conditions.", "Family and social support, with the person's consent."] }
 ] },
 { tab: "Support & Safety", blocks: [
   { h: "Nursing Care of a Person with PTSD", ul: ["Establish trust and a therapeutic relationship.", "Provide a safe and calm environment.", "Assess symptoms and emotional responses.", "Monitor patient safety and risk of self-harm.", "Communicate calmly and avoid judgment.", "Do not force the patient to discuss traumatic events.", "Help identify triggers and develop coping strategies.", "Teach relaxation and grounding techniques.", "Encourage medication adherence.", "Promote healthy sleep, nutrition and physical activity.", "Encourage participation in psychotherapy.", "Educate the patient and family about PTSD.", "Encourage regular follow-up appointments."] },
   { h: "Supportive Communication", ul: ["Listen calmly without judgment.", "Allow the person to choose what they want to share.", "Acknowledge feelings and avoid minimizing the experience.", "Ask what would help the person feel safe.", "Offer choices and explain what will happen next.", "Do not pressure the person to describe traumatic details.", "Avoid criticism, blame, or statements such as “Just forget it.”", "Encourage professional support when appropriate."], p: ["<em>Example: “I'm here with you. You do not have to talk about anything you are not ready to discuss.”</em>"] },
   { h: "Seek Professional Help When", ul: ["Symptoms persist, worsen or interfere with daily life.", "Flashbacks, nightmares or avoidance cause significant distress.", "Sleep, work, education or relationships are affected.", "The person uses alcohol or substances to cope with distress."] },
   { h: "Seek Urgent Help When", ul: ["The person may harm themselves or someone else.", "The person cannot maintain immediate safety.", "There is immediate danger or a severe mental health crisis."], p: ["In immediate danger, contact local emergency services or visit the nearest emergency department."] }
 ] },
 { tab: "Myths", blocks: [
   { h: "Myth: Everyone who experiences trauma develops PTSD.", p: ["<strong>Fact:</strong> Not everyone exposed to trauma develops PTSD."] },
   { h: "Myth: PTSD only affects military personnel.", p: ["<strong>Fact:</strong> PTSD can affect people from many backgrounds."] },
   { h: "Myth: PTSD means a person is weak.", p: ["<strong>Fact:</strong> PTSD is not a character flaw or personal failure."] },
   { h: "Myth: A person should simply move on.", p: ["<strong>Fact:</strong> PTSD may require professional treatment and support."] },
   { h: "Myth: PTSD cannot be treated.", p: ["<strong>Fact:</strong> Evidence-based treatments can reduce symptoms and improve functioning."] },
   { h: "Myth: Everyone with PTSD has the same symptoms.", p: ["<strong>Fact:</strong> Symptoms and experiences differ between individuals."] }
 ] },
 { tab: "References", blocks: [
   { h: "References", ul: ["American Psychiatric Association. <em>Diagnostic and Statistical Manual of Mental Disorders, Fifth Edition (DSM-5)</em>.", "<a href=\"https://www.ptsd.va.gov/\" target=\"_blank\" rel=\"noopener\">U.S. Department of Veterans Affairs – National Center for PTSD</a>", "<a href=\"https://www.healthquality.va.gov/guidelines/MH/ptsd/\" target=\"_blank\" rel=\"noopener\">VA/DoD Clinical Practice Guideline for PTSD</a>", "<a href=\"https://www.nimh.nih.gov/health/topics/post-traumatic-stress-disorder-ptsd\" target=\"_blank\" rel=\"noopener\">National Institute of Mental Health – PTSD</a>", "<a href=\"https://www.who.int/health-topics/mental-health\" target=\"_blank\" rel=\"noopener\">World Health Organization – Mental Health</a>"] }
 ] }
]};
