const choice = (id, prompt, options, answer, explanation) => ({ id, prompt, options, answer, explanation });
const fill = (id, prompt, answer, explanation) => ({ id, type: 'fill', prompt, answer, explanation });
const order = (id, prompt, words, answer, explanation) => ({ id, type: 'order', prompt, words, answer, explanation });
const match = (id, prompt, pairs, explanation) => ({ id, type: 'match', prompt, pairs, explanation });
const guided = (id, prompt, modelAnswer, explanation) => ({ id, type: 'guided', prompt, modelAnswer, explanation });

const cards = [
  ['contact', 'a person or organisation you can communicate with', 'Please save the client’s contact details.', 'A contact is a person or organisation you can communicate with.'],
  ['department', 'a part of a company or organisation with a particular job', 'The finance department checks the payment request.', 'A department is one part of a company.'],
  ['request', 'an ask for information, help, or action', 'We received a request for a copy of the document.', 'You can make, receive, or answer a request.'],
  ['reference', 'information used to identify or find something', 'Please include the order reference in your email.', 'A reference helps another person identify an item.'],
  ['document', 'an official or written piece of information', 'The manager signed the document this morning.', 'A document can be a form, report, or agreement.'],
  ['issue', 'a problem that needs attention', 'The support team solved the login issue quickly.', 'An issue is a problem that needs attention.'],
  ['service', 'help or work provided for customers', 'The company offers a delivery service on weekdays.', 'A service is work or help provided to customers.'],
  ['branch', 'a local office or store of a larger organisation', 'Our branch opens at nine on Monday.', 'A branch is one local part of a larger organisation.'],
  ['equipment', 'the tools or machines needed for a task', 'The new equipment is in the meeting room.', 'Equipment is usually treated as an uncountable noun.'],
  ['procedure', 'the usual way of doing a task', 'Follow the procedure before you send the file.', 'A procedure is a set way of doing something.']
].map(([word, definition, example, backNote]) => ({ id: word, word, definition, example, backNote }));

const conversations = [
  { id: 'new-contact', title: 'A new contact', scenario: 'You are finding the right person for a client request.', partner: 'Mina', turns: [
    { prompt: 'Who can answer this client request?', options: ['The colleague who works in customer service can help.', 'The colleague which works in customer service can help.', 'The colleague where works in customer service can help.'], answer: 0 },
    { prompt: 'What information does she need?', options: ['She needs the order reference and the client’s name.', 'She needs where the client’s name.', 'She needs why the client’s name.'], answer: 0 },
    { prompt: 'Where can I find the reference?', options: ['It is in the document that arrived this morning.', 'It is why the document arrived this morning.', 'It is what the document arrived this morning.'], answer: 0 },
    { prompt: 'Why is the request urgent?', options: ['Because the client needs the service today.', 'Because the client needs who today.', 'Because the client needs where today.'], answer: 0 },
    { prompt: 'How should I contact her?', options: ['Send a short email with the details.', 'Send where a short email with the details.', 'Send why a short email with the details.'], answer: 0 }
  ] },
  { id: 'office-issue', title: 'A small office issue', scenario: 'You are reporting a problem before a meeting.', partner: 'Arda', turns: [
    { prompt: 'What is the issue in the meeting room?', options: ['The equipment that we need is not working.', 'The equipment who we need is not working.', 'The equipment where we need is not working.'], answer: 0 },
    { prompt: 'Who can check it?', options: ['The technician who supports our branch can check it.', 'The technician which supports our branch can check it.', 'The technician what supports our branch can check it.'], answer: 0 },
    { prompt: 'When does the meeting start?', options: ['It starts at three this afternoon.', 'It starts why three this afternoon.', 'It starts who three this afternoon.'], answer: 0 },
    { prompt: 'How can we continue if the equipment fails?', options: ['We can use the laptop in the small office.', 'We can use why the laptop in the small office.', 'We can use who the laptop in the small office.'], answer: 0 },
    { prompt: 'Which document do we need?', options: ['The document that explains the procedure.', 'The document who explains the procedure.', 'The document where explains the procedure.'], answer: 0 }
  ] },
  { id: 'branch-visit', title: 'Preparing for a branch visit', scenario: 'You are arranging a short visit to another branch.', partner: 'Elif', turns: [
    { prompt: 'Where is the branch that we are visiting?', options: ['It is near the city centre.', 'It is why the city centre.', 'It is who the city centre.'], answer: 0 },
    { prompt: 'Who will meet us there?', options: ['The manager who leads the local team.', 'The manager which leads the local team.', 'The manager where leads the local team.'], answer: 0 },
    { prompt: 'What should we bring?', options: ['The document that contains the new procedure.', 'The document who contains the new procedure.', 'The document where contains the new procedure.'], answer: 0 },
    { prompt: 'Why are we visiting this branch?', options: ['To discuss a request from their department.', 'To discuss who from their department.', 'To discuss where from their department.'], answer: 0 },
    { prompt: 'How will we travel there?', options: ['We will take the train after lunch.', 'We will take why the train after lunch.', 'We will take who the train after lunch.'], answer: 0 }
  ] }
];

const finalGroups = [
  { id: 'choose', label: '01–03 · CHOOSE', title: 'Choose the natural message', questions: [
    choice('c1', 'You need to find the right colleague. Which question is natural?', ['Who deals with this request?', 'Which deals with this request?', 'Where deals with this request?'], 0, 'Use “who” when you are asking about a person.'),
    choice('c2', 'Which email sentence is clear?', ['Please send the document that explains the procedure.', 'Please send the document who explains the procedure.', 'Please send the document where explains the procedure.'], 0, '“That” can introduce a clause that identifies a thing: the document that explains the procedure.'),
    choice('c3', 'A colleague asks for the meeting time. Which reply fits?', ['It starts at 2 p.m. in the main office.', 'It starts who at 2 p.m. in the main office.', 'It starts why at 2 p.m. in the main office.'], 0, 'A time question needs a time answer; no extra question word is needed in the reply.')
  ] },
  { id: 'complete', label: '04–06 · COMPLETE', title: 'Complete useful questions', questions: [
    fill('f1', '“_____ is the client meeting?” “It is on Thursday morning.”', 'When', 'Use “when” to ask about time.'),
    fill('f2', '“_____ are you sending the document?” “By email.”', 'How', 'Use “how” to ask about the method.'),
    fill('f3', '“_____ do we need a new procedure?” “Because the old one is confusing.”', 'Why', 'Use “why” to ask for a reason.')
  ] },
  { id: 'build', label: '07–09 · BUILD', title: 'Build clear work messages', questions: [
    order('o1', 'Put the question in a natural order.', ['Where', 'is', 'the', 'branch', 'office?'], ['Where', 'is', 'the', 'branch', 'office?'], 'Start with the question word, then use the verb before the subject.'),
    order('o2', 'Put the description in a natural order.', ['The', 'person', 'who', 'answered', 'the', 'request', 'was', 'helpful.'], ['The', 'person', 'who', 'answered', 'the', 'request', 'was', 'helpful.'], '“Who answered the request” identifies the person.'),
    order('o3', 'Put the update in a natural order.', ['This', 'is', 'the', 'document', 'that', 'we', 'need', 'for', 'the', 'meeting.'], ['This', 'is', 'the', 'document', 'that', 'we', 'need', 'for', 'the', 'meeting.'], '“That we need for the meeting” identifies the document.')
  ] },
  { id: 'match', label: '10–12 · MATCH', title: 'Match the question to the information', questions: [
    match('m1', 'Match each question to the information it asks for.', [{ left: 'Who?', right: 'a person' }, { left: 'Where?', right: 'a place' }], '“Who” asks about a person; “where” asks about a place.'),
    match('m2', 'Match each question to the information it asks for.', [{ left: 'When?', right: 'a time' }, { left: 'Why?', right: 'a reason' }], '“When” asks about time; “why” asks for a reason.'),
    match('m3', 'Match each noun to the best word for its description.', [{ left: 'a person', right: 'who' }, { left: 'a thing', right: 'that' }], 'Use “who” for a person; “that” can identify a thing in a defining clause.')
  ] },
  { id: 'reply', label: '13–15 · REPLY', title: 'Choose a helpful next reply', questions: [
    choice('r1', 'A client asks: “Where can I find the new procedure?”', ['You can find it in the shared document.', 'You can find who it in the shared document.', 'You can find why it in the shared document.'], 0, 'Use a place phrase to answer “where”.'),
    choice('r2', 'A colleague says: “I need to speak to the person who manages this branch.” Which reply fits?', ['Her name is Derya. I will introduce you.', 'Which name is Derya. I will introduce you.', 'Where name is Derya. I will introduce you.'], 0, 'The first sentence gives the identifying information the colleague needs.'),
    choice('r3', 'A colleague asks: “What is this reference for?”', ['It identifies the request from yesterday.', 'It identifies where the request from yesterday.', 'It identifies who the request from yesterday.'], 0, '“What” asks for information about a thing, so the reply explains its purpose.')
  ] }
];

export const december7Lesson = {
  '2026-12-07-p4k8m2r6v9c3': {
    sections: {
      notes: { title: 'What we practised', intro: 'This lesson helps you ask for the right detail and add a clear identifying detail about a person or thing.', items: [
        { kicker: 'FOCUS 01', title: 'Ask for the missing detail', text: 'Use what, when, where, why, and how to ask about information, time, place, reason, and method.' },
        { kicker: 'FOCUS 02', title: 'Identify a person or thing', text: 'Use who for people and which or that for things when the extra words identify exactly who or what you mean.' },
        { kicker: 'FOCUS 03', title: 'Combine useful ideas', text: 'Join two short messages to make one practical sentence: The colleague who handles requests can help.' },
        { kicker: 'TRY THIS', title: 'Make it personal', text: 'Describe people, documents, places, or equipment from your own daily life or work.' }
      ] },
      grammar: { title: 'Questions and clear identifying details', intro: 'Use questions to find the information you need, then use a defining clause to identify the right person or thing.', rules: [
        { tone: 'mint', label: 'WH QUESTIONS', title: 'Ask for one useful detail', formula: 'what · when · where · why · how', explanation: 'Choose the question word that matches the information you need: a thing, time, place, reason, or method.', examples: ['When is the client meeting?', 'How are you sending the document?'] },
        { tone: 'sun', label: 'PEOPLE', title: 'Add a detail about a person', formula: 'person + who + action', explanation: 'Use who to identify the person you mean. The extra words help the listener know exactly which person.', examples: ['The colleague who handles requests can help.', 'I spoke to the manager who leads this branch.'] },
        { tone: 'blue', label: 'THINGS', title: 'Add a detail about a thing', formula: 'thing + which / that + action', explanation: 'Use which or that to identify a thing. In everyday speech, that is often a simple choice.', examples: ['This is the document that explains the procedure.', 'The equipment which we need is in the meeting room.'] },
        { tone: 'rose', label: 'ONE CLEAR MESSAGE', title: 'Combine two short ideas', formula: 'The person / thing + identifying detail + main message', explanation: 'Keep the identifying detail next to the noun so your listener can quickly see who or what you mean.', examples: ['The person who answered the request was helpful.', 'The branch that we are visiting opens at nine.'] }
      ], questions: [
        choice('g1', 'You want the time of the client call. Which question fits?', ['When is the client call?', 'Where is the client call?', 'Why is the client call?'], 0, 'Use “when” to ask about time.'),
        choice('g2', 'Which message identifies the right person naturally?', ['The colleague who manages the client account is on leave.', 'The colleague which manages the client account is on leave.', 'The colleague where manages the client account is on leave.'], 0, 'Use “who” for the person who manages the account.'),
        choice('g3', 'Which message identifies the right thing naturally?', ['Please open the document that contains the procedure.', 'Please open the document who contains the procedure.', 'Please open the document where contains the procedure.'], 0, 'Use “that” to identify the document.'),
        choice('g4', 'A colleague asks how you will send a file. Which reply fits?', ['I will send it through the shared drive.', 'I will send it why the shared drive.', 'I will send it who the shared drive.'], 0, '“How” asks for the method, so “through the shared drive” gives a natural answer.'),
        choice('g5', 'Which sentence combines the ideas clearly: “We need a technician. The technician supports our branch.”', ['We need a technician who supports our branch.', 'We need a technician which supports our branch.', 'We need a technician where supports our branch.'], 0, 'Use “who supports our branch” to identify the technician.')
      ], guidedQuestions: [
        guided('gd1', 'Write one question to ask for the time of an appointment.', 'When is the appointment?', 'Begin with “when” because you need a time.'),
        guided('gd2', 'Write one sentence about a person at work or in daily life. Start: “The person who…”', 'The person who helps me with my computer works in the support team.', 'Use “who” to add an identifying detail about a person.'),
        guided('gd3', 'Write one sentence about an object you use. Start: “This is the…”', 'This is the document that I use for new requests.', 'Use “that” to add an identifying detail about a thing.')
      ] },
      vocabulary: { title: 'Useful words for questions and requests', intro: 'These ten words help you ask for information, describe work tasks, and identify the right person, place, or item.', cards, cloze: { title: 'Ten practical messages', intro: 'Complete each message with one word from the bank. Every sentence has one clear fit.', blanks: [
        { id: 'v1', before: 'Please save the client’s ', placeholder: '_____', answer: 'contact', after: ' details.' },
        { id: 'v2', before: 'The finance ', placeholder: '_____', answer: 'department', after: ' checks the payment request.' },
        { id: 'v3', before: 'We received a ', placeholder: '_____', answer: 'request', after: ' for a copy of the document.' },
        { id: 'v4', before: 'Include the order ', placeholder: '_____', answer: 'reference', after: ' in your email.' },
        { id: 'v5', before: 'The manager signed the ', placeholder: '_____', answer: 'document', after: ' this morning.' },
        { id: 'v6', before: 'The support team solved the login ', placeholder: '_____', answer: 'issue', after: ' quickly.' },
        { id: 'v7', before: 'The company offers a delivery ', placeholder: '_____', answer: 'service', after: ' on weekdays.' },
        { id: 'v8', before: 'Our local ', placeholder: '_____', answer: 'branch', after: ' opens at nine on Monday.' },
        { id: 'v9', before: 'The new ', placeholder: '_____', answer: 'equipment', after: ' is in the meeting room.' },
        { id: 'v10', before: 'Follow the ', placeholder: '_____', answer: 'procedure', after: ' before you send the file.' }
      ] } },
      reading: { title: 'A request for the right information', intro: 'Read the message exchange and notice how the team asks clear questions and identifies the right people and documents.', paragraphs: [
        'On Monday morning, a client sent a request to the local branch. The client needed a copy of the procedure for a new delivery service, but the message did not include an order reference. Mina, who works in customer service, received the request and checked the client’s contact details.',
        'First, Mina asked, “What is the order reference?” The client replied that the reference was in a document that had been sent to a different department. Mina then asked where the document was. The client explained that it was in the shared drive used by the finance team.',
        'Mina contacted the colleague who manages that folder. He found the document and sent it to the client before lunch. The client also reported a small login issue, so Mina explained how to contact the support team. By the end of the day, the client had the information and knew who to contact for future requests.'
      ], questions: [
        choice('r1', 'Why could Mina not complete the request immediately?', ['The client had not included the order reference.', 'The local branch was closed.', 'The delivery service had ended.'], 0),
        choice('r2', 'Read and decide: the order reference was in a document on the finance team’s shared drive.', ['True', 'False'], 0, 'The client said the document was in the shared drive used by the finance team.'),
        choice('r3', 'Who helped Mina find the document?', ['The colleague who manages the folder', 'The support team', 'The client’s delivery driver'], 0),
        choice('r4', 'What extra problem did the client report?', ['A login issue', 'A missing branch', 'A late meeting'], 0),
        choice('r5', 'What did the client know by the end of the day?', ['Who to contact for future requests', 'How to manage the finance folder', 'When the branch would close'], 0)
      ] },
      dialogues: { title: 'Choose a helpful reply', intro: 'Follow three realistic conversations. Choose the reply that asks for or gives the right detail.', conversations },
      listening: { title: 'Listening: who’s who in the office', intro: 'Listen to two colleagues talking about people in their office, then answer the questions about roles and identifying details.', source: { title: 'Who’s who in the office — British Council LearnEnglish', description: 'A workplace conversation about new colleagues, departments, and who can help with a task.', url: 'https://learnenglish.britishcouncil.org/sites/podcasts/files/LearnEnglish-Listening-A2-Whos-who-in-the-office.pdf' }, questions: [
        choice('l1', 'Who is new in the department?', ['Yuki', 'Jani', 'Luciana'], 0),
        choice('l2', 'What does Luciana deal with?', ['New orders', 'IT systems', 'Email access'], 0),
        choice('l3', 'Who is the man on the phone?', ['Ian', 'Sebastian', 'Yuki'], 0),
        choice('l4', 'Who can help Yuki with email access on her mobile phone?', ['Sebastian', 'Maria', 'Luciana'], 0),
        choice('l5', 'Read and decide: Maria is responsible for the internal IT systems.', ['True', 'False'], 0, 'Jani says Maria is responsible for the internal IT systems.')
      ] },
      writing: { title: 'Write a useful request message', intro: 'Write a short message that asks for information and identifies the person or thing you need.', prompt: 'Write 5–7 sentences about a work or daily-life request. Ask two WH questions, then include two defining relative clauses about a person, document, place, or object.', checklist: ['Ask two different questions with what, when, where, why, or how.', 'Use who once for a person.', 'Use that or which once for a thing.', 'Keep the message practical and clear.'] },
      finalTest: { title: 'Use questions and identifying details in real situations', intro: 'Complete the fifteen tasks. Each one uses a practical work or daily-life message.', groups: finalGroups }
    }
  }
};
