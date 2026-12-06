const choice = (id, prompt, options, answer, explanation) => ({ id, prompt, options, answer, explanation });
const fill = (id, prompt, answer, explanation) => ({ id, type: 'fill', prompt, answer, explanation });
const order = (id, prompt, words, answer, explanation) => ({ id, type: 'order', prompt, words, answer, explanation });
const match = (id, prompt, pairs, explanation) => ({ id, type: 'match', prompt, pairs, explanation });
const expand = (id, prompt, base, steps, explanation) => ({ id, type: 'expand', prompt, base, steps, explanation });

const cards = [
  ['accurately', 'in a correct and exact way', 'Please enter the client details accurately.', 'Work accurately with names, numbers, and details.'],
  ['briefly', 'for a short time or using only a few words', 'I will briefly explain the next steps.', 'Explain or speak briefly.'],
  ['carefully', 'with attention and without making mistakes', 'Please read the invoice carefully before you approve it.', 'Check or read something carefully.'],
  ['clearly', 'in a way that is easy to understand', 'The manager explained the new process clearly.', 'Explain, write, or speak clearly.'],
  ['frequently', 'often', 'We frequently update the client during large projects.', 'Frequently means often.'],
  ['immediately', 'without waiting', 'Please tell me immediately if the plan changes.', 'Reply or act immediately.'],
  ['nearly', 'almost, but not completely', 'The team is nearly ready for the presentation.', 'Nearly ready, finished, or complete.'],
  ['politely', 'in a respectful and considerate way', 'She politely asked for more time.', 'Ask or explain politely.'],
  ['recently', 'not long ago', 'We recently introduced a simpler form.', 'Recently refers to a short time before now.'],
  ['successfully', 'with the result you wanted', 'The team successfully completed the client visit.', 'Complete or finish something successfully.']
].map(([word, definition, example, backNote]) => ({ id: word, word, definition, example, backNote }));

const conversations = [
  { id: 'update', title: 'A clear project update', scenario: 'You are preparing a short update for a client.', partner: 'Mina', turns: [
    { prompt: 'Can you explain the change to the client?', options: ['Yes, I will explain it clearly in the update.', 'Yes, I will explain it clear in the update.', 'Yes, I will clear explain it in the update.'], answer: 0 },
    { prompt: 'Should we include every detail?', options: ['No, briefly explain the main change first.', 'No, brief explain the main change first.', 'No, explain brief the main change first.'], answer: 0 },
    { prompt: 'When should we send the message?', options: ['Immediately, because the meeting starts soon.', 'Immediate, because the meeting starts soon.', 'Immediately, because the meeting soon starts.'], answer: 0 },
    { prompt: 'How should we check the numbers?', options: ['We should check them carefully before sending.', 'We should check them careful before sending.', 'We carefully should them check before sending.'], answer: 0 },
    { prompt: 'Is the document ready?', options: ['It is nearly ready, so I will finish it now.', 'It is nearly readied, so I will finish it now.', 'It nearly is ready, so I will finish it now.'], answer: 0 }
  ] },
  { id: 'visit', title: 'Preparing for a visit', scenario: 'You are planning a client visit with a colleague.', partner: 'Arda', turns: [
    { prompt: 'How often do we visit this client?', options: ['We frequently visit them during the project.', 'We frequent visit them during the project.', 'We visit frequently them during the project.'], answer: 0 },
    { prompt: 'What should we do before the visit?', options: ['We should carefully review the agenda.', 'We should careful review the agenda.', 'We should review careful the agenda.'], answer: 0 },
    { prompt: 'Where will we meet the client?', options: ['We will meet her at the office at ten.', 'We will meet her the office at ten.', 'We will at ten meet her at the office.'], answer: 0 },
    { prompt: 'What if she asks a difficult question?', options: ['I will politely ask for a moment to check the information.', 'I will polite ask for a moment to check the information.', 'I politely will ask for a moment information.'], answer: 0 },
    { prompt: 'What is the goal of the visit?', options: ['We want to successfully agree on the next steps.', 'We want to successful agree on the next steps.', 'We want successfully to agree the next steps.'], answer: 0 }
  ] },
  { id: 'process', title: 'A simpler process', scenario: 'You are discussing a new internal process.', partner: 'Elif', turns: [
    { prompt: 'Why are we changing the form?', options: ['We recently found a simpler way to collect feedback.', 'We recent found a simpler way to collect feedback.', 'We found recently a simpler way collect feedback.'], answer: 0 },
    { prompt: 'How should colleagues complete it?', options: ['They should complete it accurately and clearly.', 'They should complete it accurate and clear.', 'They should accurate complete it clearly.'], answer: 0 },
    { prompt: 'Where can they find it?', options: ['They can find it on the shared drive after lunch.', 'They can find on the shared drive it after lunch.', 'They can after lunch find it the shared drive.'], answer: 0 },
    { prompt: 'Is the new process difficult?', options: ['No, although it is new, it is easy to follow.', 'No, although it is newly, it is easy to follow.', 'No, it is new although, easy to follow.'], answer: 0 },
    { prompt: 'Did the trial work?', options: ['Yes, the team successfully used it last week.', 'Yes, the team successful used it last week.', 'Yes, the team used successfully it last week.'], answer: 0 }
  ] }
];

const expansions = [
  expand('x1', 'Start with the basic sentence, then add a detail of manner, place, time, and reason.', 'The assistant sends the email', [{ label: 'Add how', text: 'carefully' }, { label: 'Add where', text: 'from the office' }, { label: 'Add when', text: 'every morning' }, { label: 'Add why', text: 'because the client needs an update.' }], 'A clear expanded sentence commonly follows subject + verb + object, then manner, place, time, and a reason.'),
  expand('x2', 'Build a useful update by adding each detail in the guided order.', 'Our team checks the report', [{ label: 'Add how', text: 'carefully' }, { label: 'Add where', text: 'in the meeting room' }, { label: 'Add when', text: 'before lunch' }, { label: 'Add purpose', text: 'so that we can send it today.' }], 'The added details make the original message more useful without changing the core subject–verb–object structure.'),
  expand('x3', 'Make a short basic sentence more complete.', 'Mina explains the plan', [{ label: 'Add how', text: 'clearly' }, { label: 'Add to whom', text: 'to the new colleague' }, { label: 'Add when', text: 'during the call' }, { label: 'Add reason', text: 'because the deadline is close.' }], 'Put an adverb after the verb, then add the listener, time, and reason in a clear order.'),
  expand('x4', 'Add the details one by one to create a practical message.', 'The driver delivers the parcel', [{ label: 'Add how', text: 'quickly' }, { label: 'Add where', text: 'to reception' }, { label: 'Add when', text: 'every afternoon' }, { label: 'Add contrast', text: 'although traffic is heavy.' }], 'The final contrast clause explains an unexpected detail after the main sentence.'),
  expand('x5', 'Turn the core idea into a complete work message.', 'We organise the files', [{ label: 'Add how', text: 'efficiently' }, { label: 'Add where', text: 'on the shared drive' }, { label: 'Add when', text: 'at the end of each week' }, { label: 'Add purpose', text: 'so that everyone can find them.' }], 'Manner, place, and time details make the action precise; “so that” adds its purpose.')
];

const wordOrder = [
  order('w1', 'Put together a clear client message.', ['Mia', 'speaks', 'clearly', 'to', 'the', 'client', 'during', 'the', 'call.'], ['Mia', 'speaks', 'clearly', 'to', 'the', 'client', 'during', 'the', 'call.'], 'Place the manner adverb after the verb, then add who receives the action and the time.'),
  order('w2', 'Put together a routine work message.', ['We', 'carefully', 'check', 'the', 'invoice', 'at', 'the', 'office', 'every', 'Monday.'], ['We', 'carefully', 'check', 'the', 'invoice', 'at', 'the', 'office', 'every', 'Monday.'], 'A frequency or manner adverb can go before the main verb; place and time follow the object.'),
  order('w3', 'Put together a delivery update.', ['The', 'driver', 'delivered', 'the', 'parcel', 'quickly', 'to', 'reception', 'this', 'morning.'], ['The', 'driver', 'delivered', 'the', 'parcel', 'quickly', 'to', 'reception', 'this', 'morning.'], 'After the object, add how, then where, then when.'),
  order('w4', 'Put together a team update.', ['Our', 'team', 'works', 'efficiently', 'on', 'the', 'new', 'plan', 'every', 'day.'], ['Our', 'team', 'works', 'efficiently', 'on', 'the', 'new', 'plan', 'every', 'day.'], 'The adverb “efficiently” describes how the team works.'),
  order('w5', 'Put together a polite explanation.', ['He', 'politely', 'explained', 'the', 'delay', 'to', 'the', 'customer', 'because', 'the', 'delivery', 'was', 'late.'], ['He', 'politely', 'explained', 'the', 'delay', 'to', 'the', 'customer', 'because', 'the', 'delivery', 'was', 'late.'], 'Put the manner adverb before the main verb and add the reason clause at the end.')
];

const finalGroups = [
  { id: 'choice', label: '01–03 · CHOOSE', title: 'Choose the natural message', questions: [
    choice('c1', 'A colleague asks how you completed the task. Which reply fits?', ['We completed it successfully.', 'We completed it successful.', 'We successful completed it.'], 0, 'Use the adverb “successfully” to describe how the action was completed.'),
    choice('c2', 'Which update describes a noun naturally?', ['It was a careful review.', 'It was a carefully review.', 'It carefully was a review.'], 0, 'Use the adjective “careful” before the noun “review”.'),
    choice('c3', 'Which message gives the clearest order of information?', ['We checked the details carefully at the office this morning.', 'We checked carefully the details this morning at the office.', 'We this morning carefully checked at the office the details.'], 0, 'After the object, add how, then place, then time for a clear, natural message.')
  ] },
  { id: 'fill', label: '04–06 · COMPLETE', title: 'Finish useful updates', questions: [
    fill('f1', '“The presentation was good, and she spoke very _____.”', 'well', '“Well” is the irregular adverb that describes how someone spoke.'),
    fill('f2', '“Please reply _____ if the client changes the time.”', 'immediately', 'Use an adverb to describe how quickly a person should reply.'),
    fill('f3', '“The team is _____ ready for the meeting.”', 'nearly', '“Nearly” means almost, but not completely.')
  ] },
  { id: 'order', label: '07–09 · BUILD', title: 'Build clear messages', questions: [
    order('o1', 'Put together a simple update.', ['The', 'manager', 'explained', 'the', 'plan', 'clearly.'], ['The', 'manager', 'explained', 'the', 'plan', 'clearly.'], 'Place “clearly” after the object to describe how the manager explained the plan.'),
    order('o2', 'Put together a complete routine.', ['We', 'frequently', 'meet', 'the', 'client', 'at', 'the', 'office.'], ['We', 'frequently', 'meet', 'the', 'client', 'at', 'the', 'office.'], 'The frequency adverb “frequently” goes before the main verb “meet”.'),
    order('o3', 'Put together a practical reason.', ['I', 'will', 'check', 'the', 'file', 'carefully', 'because', 'the', 'numbers', 'are', 'important.'], ['I', 'will', 'check', 'the', 'file', 'carefully', 'because', 'the', 'numbers', 'are', 'important.'], 'Put the reason clause after the clear main sentence.')
  ] },
  { id: 'match', label: '10–12 · MATCH', title: 'Match the situation to the best word', questions: [
    match('m1', 'Match each description to the correct word.', [{ left: 'A person who is good at a task', right: 'a good worker' }, { left: 'A person who performs a task in a good way', right: 'works well' }], 'Use an adjective for the person or thing; use an adverb for the action.'),
    match('m2', 'Match each useful word to its meaning.', [{ left: 'Almost, but not completely', right: 'nearly' }, { left: 'Without waiting', right: 'immediately' }]),
    match('m3', 'Match each detail to its job in a sentence.', [{ left: 'carefully', right: 'how' }, { left: 'at the office', right: 'where' }], 'An adverb of manner answers “how”; a place phrase answers “where”.')
  ] },
  { id: 'reply', label: '13–15 · REPLY', title: 'Choose a helpful next reply', questions: [
    choice('r1', 'A colleague says: “I did not understand the new process.”', ['I will explain it more clearly now.', 'I will explain it more clear now.', 'I will clearly explain more it now.'], 0, 'Use “clearly” to describe how you will explain the process.'),
    choice('r2', 'A client asks when you can send the report. Which reply fits?', ['I will send it from the office this afternoon.', 'I will this afternoon send it from the office.', 'I will from the office send it this afternoon.'], 0, 'A clear order is subject + verb + object + place + time.'),
    choice('r3', 'A colleague says: “The client spoke politely.” What does “politely” describe?', ['How the client spoke', 'What the client was', 'Where the client spoke'], 0, '“Politely” is an adverb that describes the action “spoke”.')
  ] }
];

export const december6Lesson = {
  '2026-12-06-m8q3r7v2c5n9': {
    sections: {
      notes: { title: 'What we practised', intro: 'This lesson helps you describe actions clearly and grow a simple idea into a useful, longer sentence.', items: [
        { kicker: 'FOCUS 01', title: 'Describe actions', text: 'Use adverbs to explain how, when, or how often an action happens.' },
        { kicker: 'FOCUS 02', title: 'Choose the right form', text: 'Use adjectives for people and things; use adverbs for actions, including good → well.' },
        { kicker: 'FOCUS 03', title: 'Put details in order', text: 'Build from subject–verb–object, then add manner, place, time, and a reason or purpose.' },
        { kicker: 'TRY THIS', title: 'Make it useful', text: 'Expand a short workplace message so the listener knows what happened, how, where, when, and why.' }
      ] },
      grammar: { title: 'Clear actions and longer messages', intro: 'Use adverbs and a reliable detail order to make everyday and work messages more specific.', rules: [
        { tone: 'mint', label: 'ADJECTIVE / ADVERB', title: 'Describe a thing or an action', formula: 'adjective + noun · verb + adverb', explanation: 'An adjective describes a person or thing. An adverb describes how an action happens.', examples: ['It was a careful review.', 'She reviewed the file carefully.'] },
        { tone: 'sun', label: 'REGULAR ADVERBS', title: 'Add -ly to many adjectives', formula: 'clear → clearly · careful → carefully · polite → politely', explanation: 'Many adverbs end in -ly. They usually answer the question “How did it happen?”', examples: ['Please speak clearly.', 'He politely asked for more time.'] },
        { tone: 'blue', label: 'IRREGULAR FORM', title: 'Good becomes well', formula: 'a good report · work well', explanation: 'Use good as an adjective before a noun. Use well as the adverb after an action verb.', examples: ['She gave a good presentation.', 'She presented the plan well.'] },
        { tone: 'rose', label: 'DETAIL ORDER', title: 'Grow a basic sentence', formula: 'subject + verb + object + how + where + when + why', explanation: 'Start with the essential message. Then add useful details in a clear order so the sentence stays easy to follow.', examples: ['We checked the report carefully at the office this morning.', 'The assistant sent the email because the client needed an update.'] }
      ], questions: [
        choice('g1', 'Which message describes the action naturally?', ['The team worked carefully on the report.', 'The team worked careful on the report.', 'The team carefully work on the report.'], 0, 'Use the adverb “carefully” to describe how the team worked.'),
        choice('g2', 'Which phrase describes a noun naturally?', ['a clear explanation', 'a clearly explanation', 'an explanation clearly'], 0, 'Use the adjective “clear” before the noun “explanation”.'),
        fill('g3', '“She gave a good presentation, and she spoke very _____.”', 'well', '“Well” is the irregular adverb that describes how she spoke.'),
        choice('g4', 'Which order is clearest?', ['We met the client at the office this morning.', 'We met this morning the client at the office.', 'We at the office met this morning the client.'], 0, 'A clear order is subject + verb + object + place + time.'),
        fill('g5', '“Please explain the process _____ so the new team can follow it.”', 'clearly', 'Use an adverb to describe how to explain the process.')
      ], expansions, wordOrder },
      vocabulary: { title: 'Useful adverbs for clear messages', intro: 'These ten words help you describe actions, instructions, and progress at work and in daily life.', cards, cloze: { title: 'Ten clear workplace messages', intro: 'Complete each message with one word from the bank. Every sentence has one clear fit.', blanks: [
        { id: 'v1', before: 'Please enter the client details ', placeholder: '_____', answer: 'accurately', after: '.' }, { id: 'v2', before: 'I will ', placeholder: '_____', answer: 'briefly', after: ' explain the next steps.' }, { id: 'v3', before: 'Read the invoice ', placeholder: '_____', answer: 'carefully', after: ' before you approve it.' }, { id: 'v4', before: 'The manager explained the process ', placeholder: '_____', answer: 'clearly', after: '.' }, { id: 'v5', before: 'We ', placeholder: '_____', answer: 'frequently', after: ' update the client during large projects.' }, { id: 'v6', before: 'Tell me ', placeholder: '_____', answer: 'immediately', after: ' if the plan changes.' }, { id: 'v7', before: 'The team is ', placeholder: '_____', answer: 'nearly', after: ' ready for the presentation.' }, { id: 'v8', before: 'She ', placeholder: '_____', answer: 'politely', after: ' asked for more time.' }, { id: 'v9', before: 'We ', placeholder: '_____', answer: 'recently', after: ' introduced a simpler form.' }, { id: 'v10', before: 'The team ', placeholder: '_____', answer: 'successfully', after: ' completed the client visit.' }
      ] } },
      reading: { title: 'A clear update after a client visit', intro: 'Read the update and notice how the writer starts with a simple message and adds useful details.', paragraphs: [
        'On Tuesday morning, the project team met a client at the office. Mina clearly explained the new process and carefully checked the client’s questions. The client listened politely and asked for a brief written summary after the meeting.',
        'The team recently changed the process because the old form took too long to complete. They now collect feedback more efficiently on the shared drive. The new form is nearly ready for every department, although one small team still needs a technical update.',
        'After the visit, Mina immediately sent a summary to the client. She accurately listed the agreed actions, the next meeting time, and the person responsible for each task. The team successfully completed the visit, so they could begin the next phase that afternoon.'
      ], questions: [
        choice('r1', 'How did Mina explain the new process?', ['Clearly', 'Politely', 'Recently'], 0),
        choice('r2', 'Read and decide: every department can use the new form now.', ['True', 'False'], 1, 'One small team still needs a technical update.'),
        choice('r3', 'Why did the team change the process?', ['The old form took too long to complete.', 'The client did not attend the meeting.', 'The office was closed.'], 0),
        choice('r4', 'Where does the team collect feedback now?', ['On the shared drive', 'At the client’s office', 'In a written summary'], 0),
        choice('r5', 'What did Mina include in the summary?', ['Actions, the next meeting time, and responsibilities', 'A new technical update', 'The old form and its problems'], 0)
      ] },
      dialogues: { title: 'Choose a helpful reply', intro: 'Follow three realistic conversations. Choose the reply that uses a natural adverb or a clear sentence order.', conversations },
      listening: { title: 'Listening: a morning briefing', intro: 'Listen to a workplace briefing, then answer the questions about clear instructions and changes.', source: { title: 'A morning briefing — British Council LearnEnglish', description: 'A short workplace briefing with information about staff changes, parking, and a new payment system.', url: 'https://learnenglish.britishcouncil.org/free-resources/listening/a2/morning-briefing' }, questions: [
        choice('l1', 'How long will the staff car park be closed?', ['For a few weeks next month', 'For one morning', 'Until the end of the year'], 0),
        choice('l2', 'Where should staff park if they arrive after 8.30 a.m.?', ['At the church car park', 'On Brown Street', 'At the staff car park'], 0),
        choice('l3', 'Why must staff leave the church car park before 6 p.m.?', ['The church needs it in the evenings.', 'The car park closes at lunch.', 'The new manager uses it after work.'], 0),
        choice('l4', 'How can staff pay in the canteen now?', ['With a smartphone or company ID card', 'Only with cash', 'Only with a credit card'], 0),
        choice('l5', 'Read and decide: the replacement head of department starts this week.', ['True', 'False'], 1, 'The replacement starts at the end of the next month.')
      ] },
      writing: { title: 'Write a clear, longer update', intro: 'Write a short message that grows from one simple action into a useful update.', prompt: 'Write 5–7 sentences about a work task or daily plan. Start with a simple subject–verb–object sentence, then add how, where, when, and a reason or purpose.', checklist: ['Use one adverb ending in -ly.', 'Use good or well correctly once.', 'Add at least one place and one time detail.', 'Connect one idea with because, so, although, or so that.'] },
      finalTest: { title: 'Use adverbs and word order in real situations', intro: 'Complete the fifteen tasks. Each one uses a practical work or daily-life message.', groups: finalGroups }
    }
  }
};
