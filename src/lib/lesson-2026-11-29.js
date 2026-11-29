const choice = (id, prompt, options, answer, explanation) => ({ id, prompt, options, answer, explanation });
const fill = (id, prompt, answer, explanation) => ({ id, type: 'fill', prompt, answer, explanation });
const order = (id, prompt, words, answer, explanation) => ({ id, type: 'order', prompt, words, answer, explanation });
const match = (id, prompt, pairs, explanation) => ({ id, type: 'match', prompt, pairs, explanation });

const cards = [
  ['tentative', 'not fixed or certain yet', 'We have a tentative plan for Thursday afternoon.', 'Use it with plan, date, or time.'],
  ['reschedule', 'to arrange an event for a different time', 'Could we reschedule the call for Friday?', 'Use it for a meeting, call, or appointment.'],
  ['postpone', 'to move something to a later time or date', 'The team decided to postpone the presentation.', 'Use it when the new time will be later.'],
  ['arrange', 'to plan or organise something', 'I will arrange a short meeting with the client.', 'Use it with a meeting, visit, or call.'],
  ['reminder', 'a message that helps someone remember something', 'I will send a reminder before the deadline.', 'Send or set a reminder.'],
  ['priority', 'the thing that is most important to do first', 'Finishing the report is my priority this morning.', 'Use it for an important task.'],
  ['outcome', 'the result of an action or meeting', 'We will share the outcome after the meeting.', 'Use it for a result or decision.'],
  ['alternative', 'another possible choice', 'We may need an alternative time for the call.', 'Use it for another option.'],
  ['flexible', 'able to change easily when needed', 'I am flexible about the meeting time.', 'Be flexible about time, dates, or plans.'],
  ['commitment', 'a promise or responsibility that you must keep', 'I have a family commitment on Saturday.', 'Use it for a planned responsibility.']
].map(([word, definition, example, backNote]) => ({ id: word, word, definition, example, backNote }));

const conversations = [
  { id: 'client-call', title: 'A client call', scenario: 'You are arranging a short call with a client.', partner: 'Mina', turns: [
    { prompt: 'Can we speak to the client tomorrow morning?', options: ['Yes, I am going to check her availability now.', 'Yes, I check her availability now.', 'Yes, I may checking her availability now.'], answer: 0 },
    { prompt: 'What time are you suggesting?', options: ['I am meeting her at ten, so eleven may work better.', 'I will meeting her at ten, so eleven may work better.', 'I meet her at ten, so eleven might works better.'], answer: 0 },
    { prompt: 'Could the call take longer than expected?', options: ['It might, so I will keep the afternoon flexible.', 'It is going to, so I keep the afternoon flexible.', 'It may to, so I am keep the afternoon flexible.'], answer: 0 },
    { prompt: 'Should I send a reminder?', options: ['Yes, please. I will send the meeting link after lunch.', 'Yes, please. I am send the meeting link after lunch.', 'Yes, please. I going to send the meeting link after lunch.'], answer: 0 },
    { prompt: 'Great. What is the priority for the call?', options: ['We are going to agree on the next steps.', 'We will agreeing on the next steps.', 'We might to agree on the next steps.'], answer: 0 }
  ] },
  { id: 'team-plan', title: 'A team plan', scenario: 'You are preparing for next week’s presentation.', partner: 'Arda', turns: [
    { prompt: 'Is the presentation date confirmed?', options: ['Not yet. It is a tentative date at the moment.', 'Not yet. It will a tentative date at the moment.', 'Not yet. It is going confirm at the moment.'], answer: 0 },
    { prompt: 'What are we doing on Monday?', options: ['We are meeting to review the slides.', 'We will meeting to review the slides.', 'We might meeting to review the slides.'], answer: 0 },
    { prompt: 'Do you think the client will ask questions?', options: ['Yes, they may ask about the budget.', 'Yes, they are ask about the budget.', 'Yes, they going to ask about the budget.'], answer: 0 },
    { prompt: 'What if the room is unavailable?', options: ['We will arrange an alternative room.', 'We are going arrange an alternative room.', 'We might arranging an alternative room.'], answer: 0 },
    { prompt: 'Thanks. That makes the plan clear.', options: ['Good. I will share the outcome with the team.', 'Good. I am share the outcome with the team.', 'Good. I going to share the outcome with the team.'], answer: 0 }
  ] },
  { id: 'weekend', title: 'A changing plan', scenario: 'You are discussing a plan that may change.', partner: 'Elif', turns: [
    { prompt: 'Are you free on Saturday afternoon?', options: ['I might be, but I have a family commitment in the evening.', 'I will be, but I am a family commitment in the evening.', 'I am be, but I might a family commitment in the evening.'], answer: 0 },
    { prompt: 'Shall we meet for coffee before then?', options: ['That sounds good. I will let you know tomorrow.', 'That sounds good. I am let you know tomorrow.', 'That sounds good. I going to let you know tomorrow.'], answer: 0 },
    { prompt: 'What if the weather is bad?', options: ['We can postpone it, or choose an indoor place.', 'We are postpone it, or choose an indoor place.', 'We might to postpone it, or choosing an indoor place.'], answer: 0 },
    { prompt: 'Is the plan fixed?', options: ['No, it is still flexible.', 'No, it will still flexible.', 'No, it going still flexible.'], answer: 0 },
    { prompt: 'No problem. I will wait for your message.', options: ['Thanks. I am going to reply by Friday.', 'Thanks. I will replying by Friday.', 'Thanks. I might to reply by Friday.'], answer: 0 }
  ] }
];

const finalGroups = [
  { id: 'choice', label: '01–03 · CHOOSE', title: 'Choose the natural update', questions: [
    choice('c1', 'A colleague asks who will contact the client. Which reply fits?', ['I will call her after lunch.', 'I am going call her after lunch.', 'I might calling her after lunch.'], 0, 'Use “will” for a decision or offer made as you speak.'),
    choice('c2', 'You have already decided to take a course next month. Which message fits?', ['I am going to start a course next month.', 'I will starting a course next month.', 'I might to start a course next month.'], 0, 'Use “be going to” for an intention decided before you speak.'),
    choice('c3', 'You have a confirmed calendar invitation for Friday. Which message sounds natural?', ['I am meeting the supplier on Friday.', 'I will meeting the supplier on Friday.', 'I may meeting the supplier on Friday.'], 0, 'Use present continuous for a fixed future arrangement.')
  ] },
  { id: 'fill', label: '04–06 · COMPLETE', title: 'Finish useful messages', questions: [
    fill('f1', '“I am not sure yet, but I _____ join the call later.”', 'might', 'Use “might” to show that something is possible but not certain.'),
    fill('f2', '“Shall I send a _____ before the meeting?”', 'reminder', 'A reminder helps someone remember a future event.'),
    fill('f3', '“We need an _____ time if the client is busy at two.”', 'alternative', 'An alternative is another possible choice.')
  ] },
  { id: 'order', label: '07–09 · BUILD', title: 'Build practical plans', questions: [
    order('o1', 'Put together an immediate offer.', ['I', 'will', 'send', 'the', 'updated', 'invite.'], ['I', 'will', 'send', 'the', 'updated', 'invite.'], 'Use “will” when you decide to do something now.'),
    order('o2', 'Put together a planned arrangement.', ['We', 'are', 'meeting', 'the', 'client', 'at', 'ten.'], ['We', 'are', 'meeting', 'the', 'client', 'at', 'ten.'], 'Use present continuous with a time for a planned arrangement.'),
    order('o3', 'Put together a possible outcome.', ['The', 'delivery', 'may', 'arrive', 'late.'], ['The', 'delivery', 'may', 'arrive', 'late.'], 'Use “may” before the base verb to show possibility.')
  ] },
  { id: 'match', label: '10–12 · MATCH', title: 'Match the situation to the message', questions: [
    match('m1', 'Match each situation to the useful future form.', [{ left: 'A decision made now', right: 'I will send it now.' }, { left: 'An existing intention', right: 'I am going to send it tomorrow.' }], '“Will” can express an immediate decision; “going to” expresses a prior intention.'),
    match('m2', 'Match each useful word to its meaning.', [{ left: 'Move a meeting to a later time', right: 'postpone' }, { left: 'The most important task', right: 'priority' }]),
    match('m3', 'Match each connector to its job.', [{ left: 'I will call you because I need an answer.', right: 'gives a reason' }, { left: 'I need an answer, so I will call you.', right: 'shows a result' }], '“Because” introduces a reason; “so” introduces the result.')
  ] },
  { id: 'reply', label: '13–15 · REPLY', title: 'Choose a helpful next reply', questions: [
    choice('r1', 'A colleague says: “I cannot attend the meeting at two.”', ['No problem. We will reschedule it.', 'No problem. We are reschedule it.', 'No problem. We might rescheduled it.'], 0, 'Use “will” for the decision you make in response to the problem.'),
    choice('r2', 'A colleague asks: “Is the Friday visit certain?”', ['It may change, but the plan is still useful.', 'It may changes, but the plan is still useful.', 'It is may change, but the plan is still useful.'], 0, 'Use “may + base verb” for a future possibility.'),
    choice('r3', 'You explain why you are sending a message. Which sentence fits?', ['I am sending a reminder because the time has changed.', 'I am sending a reminder so the time has changed.', 'I send a reminder because the time will changed.'], 0, 'Use “because” before the reason for an action.')
  ] }
];

export const november29Lesson = {
  '2026-11-29-k5r8m2v6c4n7': {
    sections: {
      notes: { title: 'What we practised', intro: 'This lesson helps you make clear future plans, respond to decisions, and talk about possibilities in daily and work situations.', items: [
        { kicker: 'FOCUS 01', title: 'Decide and offer', text: 'Use will and shall when you decide now, offer help, or make a suggestion.' },
        { kicker: 'FOCUS 02', title: 'Talk about plans', text: 'Use going to for an intention and present continuous for a fixed arrangement.' },
        { kicker: 'FOCUS 03', title: 'Talk about possibilities', text: 'Use may or might when a future situation is possible but not certain.' },
        { kicker: 'TRY THIS', title: 'Connect your ideas', text: 'Use because to give a reason and so to show the result.' }
      ] },
      grammar: { title: 'Clear plans and possible changes', intro: 'Use these forms to organise calls, respond helpfully, and explain what may happen next.', rules: [
        { tone: 'mint', label: 'WILL / SHALL', title: 'Decide, offer, and suggest', formula: 'I will send it. · Shall I help? · Shall we meet at ten?', explanation: 'Use will for a decision made now, a promise, or an offer. Use shall mainly with I or we for offers and suggestions.', examples: ['I will call the client this afternoon.', 'Shall I send the reminder?', 'Shall we move the meeting to Friday?'] },
        { tone: 'sun', label: 'GOING TO', title: 'State an existing intention', formula: 'subject + be going to + base verb', explanation: 'Use be going to when the plan or intention was already in your mind before this conversation.', examples: ['I am going to prepare the slides tonight.', 'They are going to arrange a visit next week.'] },
        { tone: 'blue', label: 'PRESENT CONTINUOUS', title: 'Describe a fixed arrangement', formula: 'subject + be + verb-ing + future time', explanation: 'Use present continuous with a time or place when an arrangement is already organised.', examples: ['We are meeting the supplier at ten.', 'I am travelling to Ankara on Monday.'] },
        { tone: 'rose', label: 'MAY / MIGHT', title: 'Leave room for possibility', formula: 'may / might + base verb', explanation: 'Use may or might when something is possible but you are not certain that it will happen.', examples: ['The client may ask for more time.', 'I might join the call later.'] },
        { tone: 'mint', label: 'SO / BECAUSE', title: 'Give a reason or result', formula: 'because + reason · result + so + action', explanation: 'Use because to explain why something happens. Use so to introduce what happens as a result.', examples: ['I will leave early because the traffic is heavy.', 'The traffic is heavy, so I will leave early.'] }
      ], questions: [
        choice('g1', 'A colleague asks who can update the client. Which reply is helpful?', ['I will update her now.', 'I am going update her now.', 'I might updating her now.'], 0, 'Use “will” for a decision you make at the moment of speaking.'),
        choice('g2', 'You decided yesterday to prepare the presentation. Which update fits?', ['I am going to prepare the presentation tonight.', 'I will preparing the presentation tonight.', 'I may to prepare the presentation tonight.'], 0, 'Use “going to” for an intention you already decided on.'),
        choice('g3', 'You have a confirmed meeting in your calendar. Which sentence is natural?', ['I am meeting the team at nine tomorrow.', 'I will meeting the team at nine tomorrow.', 'I might meeting the team at nine tomorrow.'], 0, 'Use present continuous for a planned arrangement with a time.'),
        fill('g4', 'Possibility: “The supplier _____ deliver the parts on Friday.”', 'may', 'Use “may” plus the base verb “deliver” for a possible future event.'),
        choice('g5', 'Which message explains a reason clearly?', ['I will send a reminder because the time has changed.', 'I will send a reminder so the time has changed.', 'I will send a reminder because the time will changed.'], 0, 'Use “because” before the reason for sending the reminder.')
      ] },
      vocabulary: { title: 'Useful words for future plans', intro: 'These ten words help you arrange meetings, handle changes, and talk about possible next steps.', cards, cloze: { title: 'Ten clear planning messages', intro: 'Complete each message with one word from the bank. Every sentence has one clear fit.', blanks: [
        { id: 'v1', before: 'We have a ', placeholder: '_____', answer: 'tentative', after: ' plan for Thursday afternoon.' }, { id: 'v2', before: 'Could we ', placeholder: '_____', answer: 'reschedule', after: ' the call for Friday?' }, { id: 'v3', before: 'The team decided to ', placeholder: '_____', answer: 'postpone', after: ' the presentation until next week.' }, { id: 'v4', before: 'I will ', placeholder: '_____', answer: 'arrange', after: ' a short meeting with the client.' }, { id: 'v5', before: 'Please send a ', placeholder: '_____', answer: 'reminder', after: ' before the deadline.' }, { id: 'v6', before: 'Finishing the report is my top ', placeholder: '_____', answer: 'priority', after: ' today.' }, { id: 'v7', before: 'We will share the meeting ', placeholder: '_____', answer: 'outcome', after: ' with the team.' }, { id: 'v8', before: 'We may need an ', placeholder: '_____', answer: 'alternative', after: ' time for the call.' }, { id: 'v9', before: 'I am ', placeholder: '_____', answer: 'flexible', after: ' about the meeting time.' }, { id: 'v10', before: 'I have a family ', placeholder: '_____', answer: 'commitment', after: ' on Saturday evening.' }
      ] } },
      reading: { title: 'Planning a client presentation', intro: 'Read the team’s messages and notice how they distinguish decisions, arrangements, and possible changes.', paragraphs: [
        'On Monday, Hana wrote to her team: “We are meeting the client on Thursday at 10 a.m. The meeting is already in our calendars, so please check the presentation before Wednesday evening.” Ali replied, “I am going to prepare the budget section tonight because it is my priority this week.”',
        'Later that day, the client sent a message. She might need to move the meeting to the afternoon because another call may take longer than expected. Hana answered quickly: “No problem. We will keep the morning flexible, and I will send a reminder once the new time is confirmed.” The team agreed that Friday was their best alternative if Thursday did not work.',
        'On Wednesday, the client confirmed the original time. Hana wrote, “Great. We are meeting at ten as planned. Shall I send the final link to everyone?” Ali said yes and added that he would share the outcome with the wider team after the meeting. The plan was no longer tentative, but the team had a clear alternative ready.'
      ], questions: [
        choice('r1', 'Why is Hana using present continuous in her first message?', ['The meeting is already arranged in the calendars.', 'The team has not chosen a date yet.', 'The meeting may happen next month.'], 0),
        choice('r2', 'Read and decide: Ali has not yet decided whether to prepare the budget section.', ['True', 'False'], 1, 'Ali says he is going to prepare it, so he already has that intention.'),
        choice('r3', 'Why might the client move the meeting?', ['Another call may take longer than expected.', 'The team has not prepared the slides.', 'The budget section is missing.'], 0),
        choice('r4', 'What will Hana do after the new time is confirmed?', ['Send a reminder', 'Postpone the presentation', 'Prepare the budget section'], 0),
        choice('r5', 'What is the team’s alternative if Thursday does not work?', ['Friday', 'Wednesday evening', 'Monday morning'], 0)
      ] },
      dialogues: { title: 'Choose a helpful reply', intro: 'Follow three realistic conversations. Choose the reply that matches the plan, decision, or uncertainty in the message.', conversations },
      listening: { title: 'Listening: changing a meeting time', intro: 'Listen to two colleagues arrange a different time for a meeting, then answer the questions about their plan.', source: { title: 'Changing a meeting time — British Council LearnEnglish', description: 'A workplace conversation about moving a meeting and confirming the new arrangement.', url: 'https://learnenglish.britishcouncil.org/free-resources/listening/a2/changing-meeting-time' }, questions: [
        choice('l1', 'What time was the meeting originally planned for?', ['11 o’clock', '9 o’clock', '1 p.m.'], 0),
        choice('l2', 'Why does Lucy ask to move the meeting?', ['She has another important meeting at 12.', 'She is travelling to another office.', 'Her report is not ready.'], 0),
        choice('l3', 'What new time does Lucy suggest?', ['9 o’clock', '11 o’clock', '1 p.m.'], 0),
        choice('l4', 'Who will send the updated invitation to everyone?', ['Anna', 'Lucy', 'Sven'], 0),
        choice('l5', 'Read and decide: Lucy’s report is ready before the meeting.', ['True', 'False'], 0, 'Lucy says that her report is ready.')
      ] },
      writing: { title: 'Write a practical future plan', intro: 'Write a short message that a colleague could use to arrange or change a plan.', prompt: 'Write 5–7 sentences about a future meeting or visit. Say what is already arranged, what you are going to prepare, one possible change, and what you will do if the plan changes.', checklist: ['Use one sentence with will.', 'Use one sentence with going to or present continuous.', 'Use may or might once for a possible change.', 'Use because or so to connect two ideas clearly.'] },
      finalTest: { title: 'Use future forms in real situations', intro: 'Complete the fifteen tasks. Each one is a practical message, arrangement, or possible change.', groups: finalGroups }
    }
  }
};
