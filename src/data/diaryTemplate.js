// Appendix A — Daily Engineering Learning Diary (8 sections).
// Field types: text (default), choice, rating, three.
const YPN = ['Yes', 'Partially', 'No']

export const DIARY_SECTIONS = [
  {
    title: 'Course Learning — What Did I Learn?',
    fields: [
      { key: 'topics', label: 'Topics/lessons completed' },
      { key: 'concepts', label: 'Important concepts understood' },
      { key: 'terms', label: 'New terminology or technical concepts' },
      { key: 'confusing', label: 'Concepts I still find confusing' },
    ],
  },
  {
    title: 'Project Implementation — What Did I Build?',
    fields: [
      { key: 'assignedTarget', label: "Today's assigned project target", prefill: 'project' },
      { key: 'implemented', label: 'What I successfully implemented' },
      { key: 'changes', label: 'Files, components, APIs or database changes made' },
      { key: 'howItWorks', label: "How does today's implementation work?" },
      { key: 'pending', label: 'What is still pending?' },
    ],
  },
  {
    title: 'Debugging Lab — Errors and Problem Solving',
    note: "IMPORTANT: Don't just copy an error message. Explain why it occurred and how you would recognise it next time.",
    fields: [
      { key: 'error', label: 'Error or issue encountered' },
      { key: 'rootCause', label: 'What was the root cause?' },
      { key: 'identified', label: 'How did I identify the problem?' },
      { key: 'fixed', label: 'How did I fix it?' },
      { key: 'errorLearning', label: 'What did I learn from this error?' },
    ],
  },
  {
    title: "Disha's Engineering Edge — Independent Practice",
    fields: [
      { key: 'exercise', label: 'SQL/Java/Git/debugging exercise completed' },
      { key: 'solvedAlone', label: 'Could I solve it independently?', type: 'choice', options: YPN },
      { key: 'struggled', label: 'What did I struggle with?' },
      { key: 'practiseAgain', label: 'What should I practise again?' },
    ],
  },
  {
    title: 'Evening Revision',
    fields: [
      { key: 'revised', label: 'Concepts revised today' },
      { key: 'explain', label: "Can I explain today's concepts without looking at notes?", type: 'choice', options: YPN },
      { key: 'reproduce', label: 'Can I reproduce the important code or logic independently?', type: 'choice', options: YPN },
      { key: 'remember', label: 'Three important things I want to remember', type: 'three' },
    ],
  },
  {
    title: 'Self-Assessment',
    note: 'Rate yourself honestly from 1–5 (1 = needs significant improvement; 5 = confident and independent).',
    fields: [
      { key: 'rateConcepts', label: 'Conceptual understanding', type: 'rating' },
      { key: 'rateCoding', label: 'Independent coding', type: 'rating' },
      { key: 'rateDebugging', label: 'Debugging ability', type: 'rating' },
      { key: 'rateProject', label: 'Project implementation', type: 'rating' },
    ],
  },
  {
    title: "Tomorrow's Plan",
    fields: [
      { key: 'nextTopics', label: 'Topics to study' },
      { key: 'nextTarget', label: 'Project target' },
      { key: 'nextIssues', label: 'Pending issues to resolve' },
      { key: 'nextImprove', label: 'One thing I must improve tomorrow' },
    ],
  },
  {
    title: 'Daily Reflection',
    note: 'The goal is not just to finish tasks — it is to understand, implement and become more independent each day.',
    fields: [
      { key: 'biggest', label: 'What was my biggest learning today?' },
      { key: 'difficult', label: 'What did I find difficult, and why?' },
      { key: 'nowCan', label: "What can I now do independently that I couldn't do before?" },
      { key: 'status', label: 'Overall status', type: 'choice', options: ['Completed', 'Partially Completed', 'Needs Rework'] },
    ],
  },
]
