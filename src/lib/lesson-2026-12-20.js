const choice = (id, prompt, options, answer, explanation) => ({ id, prompt, options, answer, explanation });
const fill = (id, prompt, answer, explanation) => ({ id, type: 'fill', prompt, answer, explanation });
const order = (id, prompt, words, answer, explanation) => ({ id, type: 'order', prompt, words, answer, explanation });
const match = (id, prompt, pairs, explanation) => ({ id, type: 'match', prompt, pairs, explanation });
const guided = (id, prompt, modelAnswer, explanation) => ({ id, type: 'guided', prompt, modelAnswer, explanation });

const cards = [
  ['purpose', 'the reason why something is done or exists', 'The purpose of the call is to confirm the appointment.', 'Purpose means the reason for an action or thing.'],
  ['instruction', 'information that tells you how to do something', 'Please read the instructions before you use the device.', 'Instructions tell you how to do something.'],
  ['device', 'a piece of equipment made for a particular job', 'The new device is for tracking visitor numbers.', 'A device is a piece of equipment for a job.'],
  ['method', 'a way of doing something', 'The team has chosen a simple method for sharing updates.', 'A method is a way of doing something.'],
  ['preference', 'the thing that someone likes better than another option', 'Her preference is to receive the summary by email.', 'A preference is what someone likes better.'],
  ['habit', 'something you do regularly, often without thinking', 'Checking the calendar is a useful habit before a meeting.', 'A habit is something you do regularly.'],
  ['feature', 'a useful part or quality of something', 'The search feature helps users find a document quickly.', 'A feature is a useful part of a product or service.'],
  ['tool', 'something used to do a particular task', 'This tool is for collecting customer feedback.', 'A tool helps you do a particular task.'],
  ['approach', 'a way of dealing with a task or problem', 'The manager prefers a flexible approach to planning.', 'An approach is a way of dealing with something.'],
  ['benefit', 'a helpful result or advantage', 'The main benefit is saving time during busy days.', 'A benefit is a helpful result or advantage.']
].map(([word, definition, example, backNote]) => ({ id: word, word, definition, example, backNote }));

const conversations = [
  { id: 'quick-request', title: 'A quick request', scenario: 'You are explaining the reason for a short task.', partner: 'Mina', turns: [
    { prompt: 'Why did you call the supplier?', options: ['I called to check the delivery time.', 'I called for check the delivery time.', 'I called for checking the delivery time.'], answer: 0 },
    { prompt: 'What is this new tool for?', options: ['It is for tracking customer requests.', 'It is to tracking customer requests.', 'It is for track customer requests.'], answer: 0 },
    { prompt: 'What do you suggest doing first?', options: ['I suggest reading the instructions.', 'I suggest to read the instructions.', 'I suggest read the instructions.'], answer: 0 },
    { prompt: 'What do we need to do next?', options: ['We need to contact the client.', 'We need contacting the client.', 'We need contact to the client.'], answer: 0 },
    { prompt: 'What do you plan to check?', options: ['I plan to check the current status.', 'I plan checking the current status.', 'I plan check the current status.'], answer: 0 }
  ] },
  { id: 'new-device', title: 'A new device', scenario: 'You are talking with a colleague about a new office device.', partner: 'Arda', turns: [
    { prompt: 'What is the purpose of the new device?', options: ['It is for collecting visitor information.', 'It is to collecting visitor information.', 'It is for collect visitor information.'], answer: 0 },
    { prompt: 'Do you enjoy using the new method?', options: ['Yes, I enjoy using it because it is simple.', 'Yes, I enjoy to use it because it is simple.', 'Yes, I enjoy use it because it is simple.'], answer: 0 },
    { prompt: 'What does the manager want to do?', options: ['She wants to compare both methods.', 'She wants comparing both methods.', 'She wants compare both methods.'], answer: 0 },
    { prompt: 'What should we avoid?', options: ['We should avoid changing everything at once.', 'We should avoid to change everything at once.', 'We should avoid change everything at once.'], answer: 0 },
    { prompt: 'What did the team promise to do?', options: ['They promised to share the results.', 'They promised sharing the results.', 'They promised share the results.'], answer: 0 }
  ] },
  { id: 'planning-change', title: 'Planning a simple change', scenario: 'You are agreeing on clear next steps after a short review.', partner: 'Elif', turns: [
    { prompt: 'What is your preference for the meeting?', options: ['I would prefer to meet in the morning.', 'I would prefer meeting in the morning.', 'I would prefer meet in the morning.'], answer: 0 },
    { prompt: 'What do you recommend?', options: ['I recommend keeping the current routine for now.', 'I recommend to keep the current routine for now.', 'I recommend keep the current routine for now.'], answer: 0 },
    { prompt: 'What do you hope to learn?', options: ['I hope to learn which feature helps most.', 'I hope learning which feature helps most.', 'I hope learn which feature helps most.'], answer: 0 },
    { prompt: 'What have you spent time doing?', options: ['I have spent time comparing the options.', 'I have spent time to compare the options.', 'I have spent time compare the options.'], answer: 0 },
    { prompt: 'What should we remember?', options: ['Remember to send the final instruction.', 'Remember sending the final instruction.', 'Remember send the final instruction.'], answer: 0 }
  ] }
];

const finalGroups = [
  { id: 'purpose', label: '01–03 · PURPOSE', title: 'Choose a natural purpose message', questions: [
    choice('c1', 'You need to explain why you opened an email. Which sentence fits?', ['I opened the email to check the attachment.', 'I opened the email for check the attachment.', 'I opened the email for checking the attachment.'], 0, 'Use to + verb to explain why you did an action.'),
    choice('c2', 'Which sentence describes the use of a form?', ['This form is for new customers.', 'This form is to new customers.', 'This form is for help new customers.'], 0, 'Use for + noun to say who or what a thing is intended for.'),
    choice('c3', 'Which sentence describes the use of an app?', ['The app is for tracking delivery times.', 'The app is to tracking delivery times.', 'The app is for track delivery times.'], 0, 'Use for + -ing to describe the purpose or use of a thing.')
  ] },
  { id: 'complete', label: '04–06 · COMPLETE', title: 'Complete practical messages', questions: [
    fill('f1', '“I called _____ confirm the appointment.”', 'to', 'Use to before the base verb “confirm” to show the purpose of the call.'),
    fill('f2', '“This device is for _____ visitor numbers.”', 'tracking', 'After for, use the -ing form when you describe a use or purpose.'),
    fill('f3', '“We suggest _____ the instructions first.”', 'reading', '“Suggest” is followed by the -ing form in this kind of practical suggestion.')
  ] },
  { id: 'build', label: '07–09 · BUILD', title: 'Build clear replies', questions: [
    order('o1', 'Put together a purpose message.', ['I', 'called', 'to', 'check', 'the', 'delivery', 'time.'], ['I', 'called', 'to', 'check', 'the', 'delivery', 'time.'], 'Use to + base verb after “called” to show the reason for the call.'),
    order('o2', 'Put together a natural suggestion.', ['We', 'recommend', 'keeping', 'the', 'current', 'routine.'], ['We', 'recommend', 'keeping', 'the', 'current', 'routine.'], '“Recommend” is followed by the -ing form in this sentence.'),
    order('o3', 'Put together a plan.', ['They', 'plan', 'to', 'review', 'the', 'feedback.'], ['They', 'plan', 'to', 'review', 'the', 'feedback.'], '“Plan” is followed by to + the base verb.')
  ] },
  { id: 'match', label: '10–12 · MATCH', title: 'Match the message to its use', questions: [
    match('m1', 'Match each phrase to its job in the message.', [{ left: 'to check the attachment', right: 'why someone did an action' }, { left: 'for new staff', right: 'who a thing is intended for' }], 'Use to + verb for an action’s purpose and for + noun for an intended user or thing.'),
    match('m2', 'Match the verb to the natural next form.', [{ left: 'avoid', right: 'avoiding a delay' }, { left: 'decide', right: 'to contact the client' }], '“Avoid” takes -ing here, while “decide” takes to + verb.'),
    match('m3', 'Match the message to its focus.', [{ left: 'This tool is for tracking tasks.', right: 'the use of a thing' }, { left: 'I used the tool to track tasks.', right: 'the reason for an action' }], 'For + -ing describes a thing’s use; to + verb describes why someone acted.')
  ] },
  { id: 'reply', label: '13–15 · REPLY', title: 'Choose a helpful correction', questions: [
    choice('r1', 'A colleague says: “We decided meeting at 10.” Which correction fits?', ['Say “We decided to meet at 10.”', 'Say “We decided meeting to 10.”', 'Say “We decided for meeting at 10.”'], 0, '“Decide” is followed by to + the base verb.'),
    choice('r2', 'A colleague says: “I enjoy to use this feature.” Which correction fits?', ['Say “I enjoy using this feature.”', 'Say “I enjoy use this feature.”', 'Say “I enjoy for using this feature.”'], 0, '“Enjoy” is followed by the -ing form.'),
    choice('r3', 'A colleague says: “This tool is to collect feedback.” Which correction fits?', ['Say “This tool is for collecting feedback.”', 'Say “This tool is to collecting feedback.”', 'Say “This tool is for collect feedback.”'], 0, 'Use for + -ing to describe the purpose or use of a tool.')
  ] }
];

export const december20Lesson = {
  '2026-12-20-f6q2m8r4v9c7': {
    sections: {
      notes: { title: 'Purpose, gerunds, and to-infinitives', intro: 'Use this homework to explain why you do something, what a thing is for, and what you plan, suggest, enjoy, or need to do.', items: [
        { kicker: 'ACTION PURPOSE', title: 'Use to + verb', text: 'Use to + base verb to explain why you do an action: I called to confirm the appointment.' },
        { kicker: 'THING PURPOSE', title: 'Use for + noun or -ing', text: 'Use for + noun for an intended user or thing, and for + -ing for a use: This guide is for new staff. This tool is for tracking tasks.' },
        { kicker: 'GERUND', title: 'Use -ing after common verbs', text: 'Useful patterns include avoid, enjoy, finish, keep, recommend, spend time, suggest, and stop + -ing. Use the sentence context to choose the natural next form.' },
        { kicker: 'TO-INFINITIVE', title: 'Use to + verb after common verbs', text: 'Useful patterns include decide, forget, help, hope, learn, need, offer, plan, promise, remember, seem, try, want, would like, would love, would hate, and would prefer + to + verb.' }
      ] },
      grammar: { title: 'Say why, describe use, and choose the next form', intro: 'Use the whole message to choose a natural phrase. The exercises focus on common patterns from the lesson, not every possible verb meaning.', rules: [
        { tone: 'mint', label: 'WHY YOU ACT', title: 'Use to + base verb for purpose', formula: 'action + to + base verb', explanation: 'Use to + verb to explain why someone does an action.', examples: ['I called to confirm the appointment.', 'She opened the file to check the details.'] },
        { tone: 'sun', label: 'WHAT A THING IS FOR', title: 'Use for + noun or for + -ing', formula: 'for + noun · for + verb-ing', explanation: 'Use for + noun to name an intended user or thing. Use for + -ing to describe the use of a tool, service, or place.', examples: ['This guide is for new staff.', 'This tool is for tracking tasks.'] },
        { tone: 'blue', label: 'COMMON -ING PATTERNS', title: 'Use a gerund after selected verbs', formula: 'avoid / enjoy / keep / recommend / suggest + verb-ing', explanation: 'After these common verbs, use the -ing form in clear practical messages.', examples: ['We suggest checking the instructions.', 'She enjoys learning new systems.', 'Avoid changing everything at once.'] },
        { tone: 'rose', label: 'COMMON TO PATTERNS', title: 'Use to + verb after selected verbs', formula: 'plan / decide / hope / need / want + to + verb', explanation: 'After these common verbs, use to + the base verb for an intention, need, hope, or decision.', examples: ['We plan to contact the client.', 'I hope to learn more about the feature.', 'They promised to share the results.'] },
        { tone: 'mint', label: 'PRACTICAL REMINDER', title: 'Keep one clear message focus', formula: 'purpose · use · next action', explanation: 'Some verbs can appear with more than one form in wider English. In these exercises, choose the form that makes this particular message clear and natural.', examples: ['I have spent time comparing the options.', 'Remember to send the final instruction.'] }
      ], questions: [
        choice('g1', 'A colleague asks why you called. Which reply fits?', ['I called to confirm the appointment.', 'I called for confirm the appointment.', 'I called for confirming the appointment.'], 0, 'Use to + base verb to explain the purpose of the call.'),
        choice('g2', 'Which sentence describes the use of a tool?', ['This tool is for tracking customer requests.', 'This tool is to tracking customer requests.', 'This tool is for track customer requests.'], 0, 'Use for + -ing to describe the purpose or use of a tool.'),
        choice('g3', 'Which message gives a practical suggestion?', ['I suggest checking the instructions first.', 'I suggest to check the instructions first.', 'I suggest check the instructions first.'], 0, '“Suggest” is followed by the -ing form in this kind of suggestion.'),
        choice('g4', 'Which message explains the next plan?', ['We plan to contact the customer tomorrow.', 'We plan contacting the customer tomorrow.', 'We plan contact the customer tomorrow.'], 0, '“Plan” is followed by to + the base verb.'),
        choice('g5', 'Which sentence is natural after “avoid”?', ['Avoid changing the settings before the meeting.', 'Avoid to change the settings before the meeting.', 'Avoid change the settings before the meeting.'], 0, '“Avoid” is followed by the -ing form.')
      ], guidedQuestions: [
        guided('gd1', 'Write one sentence explaining why you did a practical action.', 'I opened the document to check the instructions.', 'Use to + base verb to show the purpose of your action.'),
        guided('gd2', 'Write one sentence explaining what a useful thing is for.', 'This app is for tracking delivery times.', 'Use for + -ing to describe the use of a thing.'),
        guided('gd3', 'Write two short next-step messages: one with suggest and one with plan.', 'I suggest checking the details first. We plan to contact the supplier tomorrow.', 'Use suggest + -ing and plan + to + base verb.')
      ] },
      vocabulary: { title: 'Useful words for choices and methods', intro: 'Use these ten words to explain a purpose, a preference, or a practical way of working.', cards, cloze: { title: 'Ten clear workplace messages', intro: 'Complete each message with one word from the bank. Every sentence has one clear fit.', blanks: [
        { id: 'v1', before: 'The ', placeholder: '_____', answer: 'purpose', after: ' of the call is to confirm the appointment.' },
        { id: 'v2', before: 'Please read the ', placeholder: '_____', answer: 'instruction', after: ' before you use the device.' },
        { id: 'v3', before: 'The new ', placeholder: '_____', answer: 'device', after: ' is for tracking visitor numbers.' },
        { id: 'v4', before: 'The team has chosen a simple ', placeholder: '_____', answer: 'method', after: ' for sharing updates.' },
        { id: 'v5', before: 'Her ', placeholder: '_____', answer: 'preference', after: ' is to receive the summary by email.' },
        { id: 'v6', before: 'Checking the calendar is a useful ', placeholder: '_____', answer: 'habit', after: ' before a meeting.' },
        { id: 'v7', before: 'The search ', placeholder: '_____', answer: 'feature', after: ' helps users find a document quickly.' },
        { id: 'v8', before: 'This ', placeholder: '_____', answer: 'tool', after: ' is for collecting customer feedback.' },
        { id: 'v9', before: 'The manager prefers a flexible ', placeholder: '_____', answer: 'approach', after: ' to planning.' },
        { id: 'v10', before: 'The main ', placeholder: '_____', answer: 'benefit', after: ' is saving time during busy days.' }
      ] } },
      reading: { title: 'A small office improvement', intro: 'Read the update and notice how the writer explains purpose, makes suggestions, and describes plans.', paragraphs: [
        'Our office has started using a small new device for tracking visitor requests. The purpose is to make the reception process easier during busy hours. The device has a search feature for finding a visitor’s appointment quickly, and the main benefit is saving time for both staff and guests.',
        'Before we began the trial, the manager asked everyone to read the instructions. She suggested keeping the old method during the first week, so staff could compare both options. Most colleagues have enjoyed using the new tool, but they have also spent time checking that every request appears correctly.',
        'Next Friday, the team plans to review the feedback. The manager hopes to learn which feature is most useful and which approach needs improvement. For now, the team wants to keep the routine simple and avoid changing too many settings at once.'
      ], questions: [
        choice('r1', 'What is the purpose of the new device?', ['To make reception easier during busy hours', 'To replace all reception staff', 'To plan staff holidays'], 0),
        choice('r2', 'Read and decide: staff stopped using the old method immediately.', ['False', 'True'], 0, 'The manager suggested keeping the old method during the first week.'),
        choice('r3', 'Why did staff read the instructions?', ['The manager asked them to before the trial.', 'The device could not start without them.', 'Guests asked them to send a copy.'], 0),
        choice('r4', 'What does the team plan to do next Friday?', ['Review the feedback', 'Buy another device', 'Change every setting'], 0),
        choice('r5', 'What does the manager hope to learn?', ['Which feature is most useful and what needs improvement', 'Which guest arrived first', 'How to remove the search feature'], 0)
      ] },
      dialogues: { title: 'Purpose and next-step conversations', intro: 'Start a conversation and choose the reply that fits the message.', conversations },
      listening: { title: 'Listening: making a decision', intro: 'Listen to the British Council meeting. Notice how the speakers explain what they need to do and choose an approach for the project.', source: { title: 'Making a decision — British Council LearnEnglish', description: 'A project meeting about deciding a timeline and choosing a flexible approach.', url: 'https://learnenglish.britishcouncil.org/free-resources/listening/b1/making-decision' }, questions: [
        choice('l1', 'What is the meeting mainly about?', ['Defining the timeline for a new project', 'Choosing a new office device', 'Planning a holiday'], 0),
        choice('l2', 'What does Emiko think the group needs to do?', ['Decide together what to do', 'Wait for the head office', 'Start without a discussion'], 0),
        choice('l3', 'What does David prefer at first?', ['A clear plan before phase one starts', 'Starting quickly without a plan', 'Changing the project leader'], 0),
        choice('l4', 'Why does Carolina disagree with David?', ['Plans can change and the business needs flexibility.', 'She does not understand the project.', 'She wants to delay every phase.'], 0),
        choice('l5', 'What approach does the group decide to follow?', ['Start quickly and keep planning later stages', 'Wait until every detail is complete', 'Cancel the project'], 0)
      ] },
      writing: { title: 'Write a practical message', intro: 'Write a short update about a helpful tool, a task, or a simple plan.', prompt: 'Write 5–7 sentences. Include one action purpose with to, one thing purpose with for, one verb + -ing sentence, and one verb + to-infinitive sentence.', checklist: ['Use to + a base verb to explain why you did something.', 'Use for + a noun or -ing to describe a use.', 'Use one clear verb + -ing pattern.', 'Use one clear verb + to-infinitive pattern.'] },
      finalTest: { title: 'Real-life review', intro: 'Use these fifteen short situations to practise natural purpose and verb patterns.', groups: finalGroups }
    }
  }
};
