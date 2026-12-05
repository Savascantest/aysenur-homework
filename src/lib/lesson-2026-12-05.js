const choice = (id, prompt, options, answer, explanation) => ({ id, prompt, options, answer, explanation });
const fill = (id, prompt, answer, explanation) => ({ id, type: 'fill', prompt, answer, explanation });
const order = (id, prompt, words, answer, explanation) => ({ id, type: 'order', prompt, words, answer, explanation });
const match = (id, prompt, pairs, explanation) => ({ id, type: 'match', prompt, pairs, explanation });

const cards = [
  ['constraint', 'something that limits what you can do', 'Time is the main constraint for this project.', 'A time, budget, or technical constraint.'],
  ['clarify', 'to make something easier to understand', 'Could you clarify the final deadline?', 'Clarify a point, a request, or a deadline.'],
  ['stakeholder', 'a person or group affected by a project or decision', 'The team will update each stakeholder tomorrow.', 'A client can be a stakeholder.'],
  ['efficient', 'working well without wasting time or resources', 'The new process is more efficient than the old one.', 'An efficient process saves time.'],
  ['relevant', 'connected to the subject or situation', 'Please include only relevant details in the email.', 'Relevant information is useful for the task.'],
  ['draft', 'a first version that can be changed', 'I will send you a draft before the call.', 'Write, review, or revise a draft.'],
  ['evidence', 'facts or information that show something is true', 'The report includes evidence for the recommendation.', 'Evidence supports a decision.'],
  ['approval', 'official agreement that something can happen', 'We need approval before we share the plan.', 'Ask for or receive approval.'],
  ['objective', 'something you are trying to achieve', 'Our objective is to reduce response times.', 'An objective gives a project direction.'],
  ['exception', 'a person or thing that does not follow a usual rule', 'Friday is an exception because the office closes early.', 'Make an exception to a usual rule.']
].map(([word, definition, example, backNote]) => ({ id: word, word, definition, example, backNote }));

const conversations = [
  { id: 'deadline', title: 'A tight deadline', scenario: 'You are explaining a project decision to a colleague.', partner: 'Mina', turns: [
    { prompt: 'Why are we sending the draft today?', options: ['Because the client needs time to review it.', 'Because of the client needs time to review it.', 'So the client needs time to review it.'], answer: 0 },
    { prompt: 'The deadline is close. Can we still improve it?', options: ['Although time is limited, we can clarify the key points.', 'Despite time is limited, we can clarify the key points.', 'However time is limited, we can clarify the key points.'], answer: 0 },
    { prompt: 'What is the purpose of the short meeting?', options: ['We are meeting in order to agree on the final version.', 'We are meeting for agree on the final version.', 'We are meeting so agree on the final version.'], answer: 0 },
    { prompt: 'Will the stakeholders see every detail?', options: ['No. We will include only the relevant information.', 'No. We will include only the relevant, although.', 'No. We will include because only the relevant information.'], answer: 0 },
    { prompt: 'What happens after approval?', options: ['The plan is approved; therefore, we can begin the next phase.', 'The plan is approved, because we can begin the next phase.', 'The plan is approved despite we can begin the next phase.'], answer: 0 }
  ] },
  { id: 'process', title: 'Improving a process', scenario: 'You are discussing a change to a team process.', partner: 'Arda', turns: [
    { prompt: 'Why are we changing the form?', options: ['We are changing it so that clients can reply more quickly.', 'We are changing it because clients can reply more quickly.', 'We are changing it despite clients can reply more quickly.'], answer: 0 },
    { prompt: 'Is the current form useful?', options: ['It is useful; however, it takes too long to complete.', 'It is useful; because, it takes too long to complete.', 'It is useful; in spite of, it takes too long to complete.'], answer: 0 },
    { prompt: 'Do we have evidence for the change?', options: ['Yes, the response data shows the new version is more efficient.', 'Yes, although the response data shows the new version.', 'Yes, so the response data shows the new version.'], answer: 0 },
    { prompt: 'Will everyone use the new form?', options: ['Yes, except for one team with a technical constraint.', 'Yes, despite one team has a technical constraint.', 'Yes, because of one team has a technical constraint.'], answer: 0 },
    { prompt: 'What is the main objective?', options: ['To save time without losing relevant information.', 'For save time without losing relevant information.', 'So save time without losing relevant information.'], answer: 0 }
  ] },
  { id: 'client', title: 'A client request', scenario: 'You are responding to a request that needs a clear explanation.', partner: 'Elif', turns: [
    { prompt: 'Can we send the report before lunch?', options: ['We can, although we still need final approval.', 'We can, despite we still need final approval.', 'We can, because of we still need final approval.'], answer: 0 },
    { prompt: 'Why do we need approval?', options: ['Because the report contains a new recommendation.', 'Because of the report contains a new recommendation.', 'Therefore the report contains a new recommendation.'], answer: 0 },
    { prompt: 'How should we explain the delay?', options: ['The review took longer; consequently, the report will arrive this afternoon.', 'The review took longer; because, the report will arrive this afternoon.', 'The review took longer; despite, the report will arrive this afternoon.'], answer: 0 },
    { prompt: 'Is the client unhappy?', options: ['Not yet, though she asked us to clarify the timeline.', 'Not yet, despite she asked us to clarify the timeline.', 'Not yet, so she asked us to clarify the timeline.'], answer: 0 },
    { prompt: 'What will you do next?', options: ['I will send a brief update so that she knows the plan.', 'I will send a brief update for she knows the plan.', 'I will send a brief update because of she knows the plan.'], answer: 0 }
  ] }
];

const finalGroups = [
  { id: 'choice', label: '01–03 · CHOOSE', title: 'Choose the natural message', questions: [
    choice('c1', 'A colleague asks why a meeting was moved. Which reply fits?', ['Because the client asked for more time.', 'Because of the client asked for more time.', 'So the client asked for more time.'], 0, 'Use “because” before a full clause with a subject and verb.'),
    choice('c2', 'You explain a contrast in a progress update. Which message is natural?', ['Although the task was difficult, the team finished it.', 'Despite the task was difficult, the team finished it.', 'However the task was difficult, the team finished it.'], 0, 'Use “although” before a full clause to introduce contrast.'),
    choice('c3', 'You explain the purpose of a short call. Which message fits?', ['We are calling in order to clarify the request.', 'We are calling for clarify the request.', 'We are calling so clarify the request.'], 0, 'Use “in order to” followed by the base verb to show purpose.')
  ] },
  { id: 'fill', label: '04–06 · COMPLETE', title: 'Finish useful updates', questions: [
    fill('f1', '“_____ the rain, the delivery arrived on time.”', 'Despite', 'Use “despite” before a noun phrase such as “the rain”.'),
    fill('f2', '“The client needs more detail; _____, we will add an example.”', 'therefore', 'Use “therefore” to introduce the result of the previous idea.'),
    fill('f3', '“Please save the file _____ that the team can review it.”', 'so', 'Use “so that” before a clause to explain purpose.')
  ] },
  { id: 'order', label: '07–09 · BUILD', title: 'Build clear explanations', questions: [
    order('o1', 'Put together a reason for an action.', ['We', 'changed', 'the', 'plan', 'because', 'the', 'deadline', 'moved.'], ['We', 'changed', 'the', 'plan', 'because', 'the', 'deadline', 'moved.'], 'Use “because” to introduce the reason for changing the plan.'),
    order('o2', 'Put together a purpose statement.', ['I', 'will', 'write', 'a', 'brief', 'in', 'order', 'to', 'clarify', 'the', 'objective.'], ['I', 'will', 'write', 'a', 'brief', 'in', 'order', 'to', 'clarify', 'the', 'objective.'], 'Use “in order to” plus the base verb “clarify” to show purpose.'),
    order('o3', 'Put together a contrast.', ['The', 'evidence', 'was', 'limited,', 'yet', 'the', 'team', 'made', 'a', 'decision.'], ['The', 'evidence', 'was', 'limited,', 'yet', 'the', 'team', 'made', 'a', 'decision.'], 'Use “yet” to connect two contrasting ideas in one sentence.')
  ] },
  { id: 'match', label: '10–12 · MATCH', title: 'Match the situation to the best wording', questions: [
    match('m1', 'Match each sentence need to the connector.', [{ left: 'Give a reason with a full clause', right: 'because' }, { left: 'Give a reason with a noun phrase', right: 'because of' }], 'Use “because + clause” and “because of + noun phrase”.'),
    match('m2', 'Match each word to its useful meaning.', [{ left: 'A fact that supports a decision', right: 'evidence' }, { left: 'Official agreement to proceed', right: 'approval' }]),
    match('m3', 'Match each connector to its job.', [{ left: 'Although the file is short, it is complete.', right: 'contrast' }, { left: 'The file is complete, so we can send it.', right: 'result' }], '“Although” introduces contrast; “so” introduces the result.')
  ] },
  { id: 'reply', label: '13–15 · REPLY', title: 'Choose a helpful next reply', questions: [
    choice('r1', 'A colleague says: “The client did not approve the draft.”', ['However, we can revise it and send it again tomorrow.', 'However, we can revise it because tomorrow.', 'However, despite we can revise it tomorrow.'], 0, 'Use “however” to introduce a contrasting point in a new sentence or after a semicolon.'),
    choice('r2', 'A colleague asks why the team used a shorter form. Which reply fits?', ['We used it so that clients could complete it quickly.', 'We used it because of clients could complete it quickly.', 'We used it despite clients could complete it quickly.'], 0, 'Use “so that + clause” to explain the purpose of an action.'),
    choice('r3', 'A colleague says: “The office was closed on Friday.”', ['Therefore, we moved the meeting to Monday.', 'Although, we moved the meeting to Monday.', 'Because of, we moved the meeting to Monday.'], 0, 'Use “therefore” to show the result of the office being closed.')
  ] }
];

export const december5Lesson = {
  '2026-12-05-h7t4n9q2c6v8': {
    sections: {
      notes: { title: 'What we practised', intro: 'This lesson helps you connect ideas clearly when you explain a plan, give a reason, show a contrast, or state a purpose.', items: [
        { kicker: 'FOCUS 01', title: 'Show a contrast', text: 'Use although, though, however, yet, despite, and in spite of to connect ideas that do not match.' },
        { kicker: 'FOCUS 02', title: 'Explain a purpose', text: 'Use for, in order to, and so that to say why an action is useful.' },
        { kicker: 'FOCUS 03', title: 'Give a reason or result', text: 'Use because and because of for reasons; use so, consequently, and therefore for results.' },
        { kicker: 'TRY THIS', title: 'Make it useful', text: 'Use these connectors in emails, updates, meetings, and clear everyday explanations.' }
      ] },
      grammar: { title: 'Connect ideas in clear messages', intro: 'These forms help you make your explanations more complete without making them complicated.', rules: [
        { tone: 'mint', label: 'CONTRAST', title: 'Show an unexpected difference', formula: 'although / though + clause · despite / in spite of + noun or -ing · clause; however, clause', explanation: 'Use although or though before a full clause. Use despite or in spite of before a noun phrase or verb ending in -ing. Use however or yet to add a contrasting point.', examples: ['Although the task was difficult, we finished it.', 'Despite the delay, the client was satisfied.', 'The task was difficult; however, we finished it.'] },
        { tone: 'sun', label: 'PURPOSE', title: 'Explain why you do something', formula: 'for + noun · in order to + base verb · so that + clause', explanation: 'Use for before a noun, in order to before a base verb, and so that before a complete clause.', examples: ['This note is for the client.', 'I called in order to clarify the request.', 'I wrote a summary so that everyone could understand.'] },
        { tone: 'blue', label: 'REASON', title: 'Explain the cause', formula: 'because + clause · because of + noun phrase', explanation: 'Use because when the reason has a subject and a verb. Use because of before a noun phrase.', examples: ['We left early because the traffic was heavy.', 'The meeting moved because of the traffic.'] },
        { tone: 'rose', label: 'RESULT', title: 'Show what happens next', formula: 'clause, so + clause · clause; therefore / consequently, clause', explanation: 'Use so for a direct result. Therefore and consequently are more formal and normally follow a full stop or semicolon.', examples: ['The client needed more detail, so we added an example.', 'The client needed more detail; therefore, we added an example.'] }
      ], questions: [
        choice('g1', 'A delivery arrived late, but the client was patient. Which update fits?', ['Although the delivery arrived late, the client was patient.', 'Despite the delivery arrived late, the client was patient.', 'Because the delivery arrived late, the client was patient.'], 0, 'Use “although” before the full clause “the delivery arrived late”.'),
        choice('g2', 'Which note gives a reason with a noun phrase?', ['The meeting moved because of the transport strike.', 'The meeting moved because of the transport strike started.', 'The meeting moved because the transport strike.'], 0, 'Use “because of” before the noun phrase “the transport strike”.'),
        fill('g3', 'Purpose: “I will send a brief _____ to clarify the objective.”', 'in order', 'Use “in order to” followed by the base verb “clarify” to show purpose.'),
        choice('g4', 'The team needed more evidence. Which result is natural?', ['Therefore, they postponed the decision.', 'Although, they postponed the decision.', 'Because of, they postponed the decision.'], 0, 'Use “therefore” to introduce the result of needing more evidence.'),
        choice('g5', 'Which sentence has the correct form after “despite”?', ['Despite having limited time, we completed the draft.', 'Despite we had limited time, we completed the draft.', 'Despite to have limited time, we completed the draft.'], 0, 'Use a noun phrase or verb ending in -ing after “despite”.')
      ] },
      vocabulary: { title: 'Useful words for clear explanations', intro: 'These ten words help you explain decisions, describe a project, and write focused updates.', cards, cloze: { title: 'Ten clear workplace messages', intro: 'Complete each message with one word from the bank. Every sentence has one clear fit.', blanks: [
        { id: 'v1', before: 'Time is the main ', placeholder: '_____', answer: 'constraint', after: ' for this project.' }, { id: 'v2', before: 'Could you ', placeholder: '_____', answer: 'clarify', after: ' the final deadline?' }, { id: 'v3', before: 'We will update every ', placeholder: '_____', answer: 'stakeholder', after: ' tomorrow.' }, { id: 'v4', before: 'The new process is more ', placeholder: '_____', answer: 'efficient', after: ' than the old one.' }, { id: 'v5', before: 'Please include only ', placeholder: '_____', answer: 'relevant', after: ' details in the email.' }, { id: 'v6', before: 'I will send you a ', placeholder: '_____', answer: 'draft', after: ' before the call.' }, { id: 'v7', before: 'The report includes ', placeholder: '_____', answer: 'evidence', after: ' for the recommendation.' }, { id: 'v8', before: 'We need ', placeholder: '_____', answer: 'approval', after: ' before we share the plan.' }, { id: 'v9', before: 'Our main ', placeholder: '_____', answer: 'objective', after: ' is to reduce response times.' }, { id: 'v10', before: 'Friday is an ', placeholder: '_____', answer: 'exception', after: ' because the office closes early.' }
      ] } },
      reading: { title: 'A clear update for a project team', intro: 'Read the project update and notice how the writer explains contrast, purpose, reasons, and results.', paragraphs: [
        'Although the team had a short deadline, they completed a draft for the client on Tuesday. The main constraint was time, not information: the team already had enough evidence for the recommendation. However, the project lead asked them to clarify two points before the document could receive approval.',
        'On Wednesday, the team arranged a short call in order to review the feedback. The call was for the project stakeholders, so that everyone could understand the objective and the next steps. One stakeholder could not attend because of a travel delay, yet the group continued with the discussion and sent that person a brief afterwards.',
        'The feedback showed that the new process was more efficient than the old one. The client asked for one small exception in the reporting schedule; therefore, the team changed the Friday update to Monday. Despite this change, the original delivery date remained the same.'
      ], questions: [
        choice('r1', 'What was the team’s main constraint?', ['Time', 'A lack of evidence', 'The reporting schedule'], 0),
        choice('r2', 'Read and decide: the draft received approval before the project lead requested changes.', ['True', 'False'], 1, 'The project lead asked for two points to be clarified before approval.'),
        choice('r3', 'Why did the team arrange a short call?', ['To review feedback and explain the next steps.', 'To create new evidence for the recommendation.', 'To change the original delivery date.'], 0),
        choice('r4', 'Why could one stakeholder not attend?', ['A travel delay', 'A short deadline', 'A technical constraint'], 0),
        choice('r5', 'What changed after the client’s request?', ['The Friday update moved to Monday.', 'The delivery date moved to Friday.', 'The team stopped using the new process.'], 0)
      ] },
      dialogues: { title: 'Choose a helpful reply', intro: 'Follow three realistic conversations. Choose the reply that explains the connection between ideas clearly.', conversations },
      listening: { title: 'Listening: making a decision', intro: 'Listen to colleagues discuss a project decision, then answer the questions about their reasoning and next steps.', source: { title: 'Making a decision — British Council LearnEnglish', description: 'A workplace meeting in which colleagues discuss a process, share opinions, and make a decision together.', url: 'https://learnenglish.britishcouncil.org/free-resources/listening/b1/making-decision' }, questions: [
        choice('l1', 'Why have the colleagues met?', ['To define the timeline for a new project.', 'To cancel a client contract.', 'To choose a new office.'], 0),
        choice('l2', 'What does Emiko say they need to do first?', ['Decide together what will work for all departments.', 'Send the final plan to every client.', 'Choose the most efficient supplier.'], 0),
        choice('l3', 'What does David want the group to be clear about?', ['The process they will use to make the decision.', 'The client’s travel schedule.', 'The budget for the next year.'], 0),
        choice('l4', 'What does Jani suggest each person should do?', ['Give an opinion before the group discusses and decides.', 'Write a draft before the meeting.', 'Call every stakeholder personally.'], 0),
        choice('l5', 'Read and decide: the group plans to make the decision alone without discussing it.', ['True', 'False'], 1, 'Jani says the group will discuss the options and make the decision together.')
      ] },
      writing: { title: 'Write a clear project update', intro: 'Write a practical update that a colleague or client could understand quickly.', prompt: 'Write 5–7 sentences about a work task or plan. Include one contrast, one reason, one purpose, and one result.', checklist: ['Use although, though, however, yet, despite, or in spite of once.', 'Use because or because of once.', 'Use in order to or so that once.', 'Use so, therefore, or consequently once.'] },
      finalTest: { title: 'Use connectors in real situations', intro: 'Complete the fifteen tasks. Each one is a clear, useful message for a plan, update, or decision.', groups: finalGroups }
    }
  }
};
