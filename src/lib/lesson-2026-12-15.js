const choice = (id, prompt, options, answer, explanation) => ({ id, prompt, options, answer, explanation });
const fill = (id, prompt, answer, explanation) => ({ id, type: 'fill', prompt, answer, explanation });
const order = (id, prompt, words, answer, explanation) => ({ id, type: 'order', prompt, words, answer, explanation });
const match = (id, prompt, pairs, explanation) => ({ id, type: 'match', prompt, pairs, explanation });
const guided = (id, prompt, modelAnswer, explanation) => ({ id, type: 'guided', prompt, modelAnswer, explanation });

const cards = [
  ['achievement', 'something successful that you have done', 'Finishing the client presentation was a real achievement.', 'An achievement is a successful result.'],
  ['challenge', 'a difficult task or situation', 'The team has solved a difficult challenge this week.', 'A challenge is a difficult task or situation.'],
  ['opportunity', 'a chance to do something useful or enjoyable', 'I have had an opportunity to lead the meeting.', 'An opportunity is a useful chance.'],
  ['decision', 'a choice made after thinking about something', 'We have made a decision about the new service.', 'You can make or reach a decision.'],
  ['improvement', 'a change that makes something better', 'The new process has brought an improvement in response time.', 'An improvement makes something better.'],
  ['responsibility', 'a duty or task that you must manage', 'She has taken responsibility for the client account.', 'Responsibility is a duty you manage.'],
  ['solution', 'an answer to a problem', 'The support team has found a solution to the login problem.', 'A solution is an answer to a problem.'],
  ['milestone', 'an important stage in progress', 'Completing the first phase has been an important milestone.', 'A milestone marks important progress.'],
  ['confidence', 'the feeling that you can do something well', 'Speaking in meetings has given me more confidence.', 'Confidence is belief in your ability.'],
  ['possibility', 'something that may happen or be true', 'There is a possibility that the client has already replied.', 'A possibility is something that may happen.']
].map(([word, definition, example, backNote]) => ({ id: word, word, definition, example, backNote }));

const conversations = [
  { id: 'client-update', title: 'A client update', scenario: 'You are checking the progress of a client request.', partner: 'Mina', turns: [
    { prompt: 'Have you sent the revised document yet?', options: ['Yes, I have just sent it to the client.', 'Yes, I just have sent it to the client.', 'Yes, I have sent it yesterday.'], answer: 0 },
    { prompt: 'Has the client replied?', options: ['No, they have not replied yet.', 'No, they have not yet replied already.', 'No, they did not reply yet yesterday.'], answer: 0 },
    { prompt: 'Have they ever used this service before?', options: ['Yes, they have used it on two earlier projects.', 'Yes, they have used it last year.', 'Yes, they are using it since last year.'], answer: 0 },
    { prompt: 'How long have you managed this account?', options: ['I have managed it since January.', 'I have managed it for January.', 'I managed it since January.'], answer: 0 },
    { prompt: 'What has changed this week?', options: ['We have made a decision about the next phase.', 'We have made a decision last Monday.', 'We have been made a decision.'], answer: 0 }
  ] },
  { id: 'workday', title: 'A busy workday', scenario: 'You and a colleague are reviewing today’s work.', partner: 'Arda', turns: [
    { prompt: 'Why are you tired?', options: ['I have been preparing the presentation all morning.', 'I have prepared the presentation all morning.', 'I prepared the presentation since this morning.'], answer: 0 },
    { prompt: 'Have you finished it?', options: ['Yes, I have already completed the main slides.', 'Yes, I already have completed the main slides yesterday.', 'Yes, I have been completed the main slides.'], answer: 0 },
    { prompt: 'Have you checked the figures yet?', options: ['Not yet, but I have checked the first section.', 'Not already, but I checked the first section since nine.', 'Yet not, but I have been checked the first section.'], answer: 0 },
    { prompt: 'How long has the team worked on this project?', options: ['They have worked on it for three months.', 'They have worked on it since three months.', 'They worked on it for three months ago.'], answer: 0 },
    { prompt: 'Has the new process helped?', options: ['Yes, it has improved our response time.', 'Yes, it has improved our response time last week.', 'Yes, it has been improving our response time yesterday.'], answer: 0 }
  ] },
  { id: 'experience', title: 'Sharing experience', scenario: 'You are speaking with a new colleague before a meeting.', partner: 'Elif', turns: [
    { prompt: 'Have you ever led a client presentation?', options: ['Yes, I have led several presentations.', 'Yes, I have led one in 2024.', 'Yes, I have been leading one last Friday.'], answer: 0 },
    { prompt: 'Have you worked with this team for long?', options: ['Yes, I have known them since I joined the company.', 'Yes, I have been knowing them since I joined the company.', 'Yes, I knew them since I joined the company.'], answer: 0 },
    { prompt: 'What has given you more confidence?', options: ['I have had more chances to speak in meetings.', 'I have had more chances to speak in meetings yesterday.', 'I have been had more chances to speak in meetings.'], answer: 0 },
    { prompt: 'Has the manager given you feedback yet?', options: ['No, she has not had time yet.', 'No, she did not have time yet yesterday.', 'No, she has not yet had already time.'], answer: 0 },
    { prompt: 'What did you do after the last presentation?', options: ['I wrote a summary and sent it that afternoon.', 'I have written a summary that afternoon.', 'I have been writing a summary yesterday.'], answer: 0 }
  ] }
];

const finalGroups = [
  { id: 'choose', label: '01–03 · REVIEW', title: 'Choose the natural update', questions: [
    choice('c1', 'A colleague asks for an update now. Which reply fits?', ['I have just sent the final version.', 'I have just sent the final version yesterday.', 'I just have sent the final version.'], 0, '“Have just + past participle” describes a very recent action with a result now.'),
    choice('c2', 'Which sentence fits an unfinished time period?', ['We have completed two tasks this week.', 'We completed two tasks this week in 2023.', 'We have completed two tasks last week.'], 0, '“This week” can include the present; “last week” is a finished time and normally takes past simple.'),
    choice('c3', 'Which sentence describes an ongoing activity?', ['I have been working on the report all morning.', 'I have worked on the report all morning yesterday.', 'I have been worked on the report all morning.'], 0, '“Have been + -ing” emphasises an activity continuing up to now.')
  ] },
  { id: 'complete', label: '04–06 · COMPLETE', title: 'Complete clear messages', questions: [
    fill('f1', '“Have you called the supplier _____?” “No, not yet.”', 'yet', 'Use “yet” at the end of a question or negative when something is expected but has not happened.'),
    fill('f2', '“I have worked with this client _____ 2024.”', 'since', 'Use “since” with the starting point of a period.'),
    fill('f3', '“We have used this system _____ three months.”', 'for', 'Use “for” with the length of a period.')
  ] },
  { id: 'build', label: '07–09 · BUILD', title: 'Build a natural reply', questions: [
    order('o1', 'Put together a short progress update.', ['I', 'have', 'already', 'checked', 'the', 'main', 'figures.'], ['I', 'have', 'already', 'checked', 'the', 'main', 'figures.'], 'Place “already” between have/has and the past participle.'),
    order('o2', 'Put together a present-result message.', ['She', 'has', 'lost', 'her', 'office', 'key.'], ['She', 'has', 'lost', 'her', 'office', 'key.'], 'The present perfect shows a past action with a relevant result now: she cannot use the key now.'),
    order('o3', 'Put together a finished-time update.', ['We', 'met', 'the', 'client', 'last', 'Tuesday.'], ['We', 'met', 'the', 'client', 'last', 'Tuesday.'], 'Use past simple with a finished, stated time such as “last Tuesday”.')
  ] },
  { id: 'match', label: '10–12 · MATCH', title: 'Match the phrase to its use', questions: [
    match('m1', 'Match each phrase to its meaning.', [{ left: 'just', right: 'a very recent action' }, { left: 'already', right: 'an earlier-than-expected action' }], 'Both words often sit between have/has and the past participle.'),
    match('m2', 'Match each phrase to its use.', [{ left: 'for', right: 'a length of time' }, { left: 'since', right: 'a starting point' }], 'Use “for three months” but “since January”.'),
    match('m3', 'Match each message to its focus.', [{ left: 'I have finished the report.', right: 'a completed result now' }, { left: 'I have been working on the report.', right: 'an activity up to now' }], 'The simple form focuses on the result; the continuous form focuses on the activity.')
  ] },
  { id: 'reply', label: '13–15 · REPLY', title: 'Choose a helpful next reply', questions: [
    choice('r1', 'A colleague says: “I have sent the invoice yesterday.” Which helpful correction fits?', ['Use “I sent the invoice yesterday” because yesterday is a finished time.', 'Use “I have sent the invoice yesterday” because it is recent.', 'Use “I have been sending the invoice yesterday” because it took time.'], 0, 'Use past simple with a finished time expression such as “yesterday”.'),
    choice('r2', 'A colleague says: “I have been knowing her for years.” Which correction fits?', ['Say “I have known her for years.”', 'Say “I have been known her for years.”', 'Say “I knew her for years since 2020.”'], 0, '“Know” is normally a state, so use present perfect simple rather than the continuous form.'),
    choice('r3', 'A colleague asks: “Have you finished the report yet?” Which reply fits?', ['Not yet, but I have already completed the introduction.', 'Not already, but I have completed the introduction yet.', 'I have not finished it yesterday.'], 0, 'Use “yet” at the end of a negative reply; “already” can show that one part is complete.')
  ] }
];

export const december15Lesson = {
  '2026-12-15-d8p4n7r2v6c9': {
    sections: {
      notes: { title: 'Present perfect review', intro: 'Use this self-review to revisit a past action that matters now, a life experience, or something that started in the past and continues.', items: [
        { kicker: 'FORM', title: 'Build the sentence', text: 'Use have or has + past participle: I have finished. She has gone. We have seen it.' },
        { kicker: 'USE', title: 'Connect past and present', text: 'Use it for a present result, experience until now, or a situation that began in the past and continues.' },
        { kicker: 'TIME WORDS', title: 'Add the right signal', text: 'Use just, already, yet, ever, never, for, and since to make the meaning precise.' },
        { kicker: 'REVIEW', title: 'Notice the time clue', text: 'A finished time such as yesterday or last Friday normally needs past simple, not present perfect.' }
      ] },
      grammar: { title: 'Present perfect: a clear review', intro: 'Review the form, the common time words, and the difference between a present result, a finished past event, and an activity that is still continuing.', rules: [
        { tone: 'mint', label: 'FORM AND RESULT', title: 'Use have/has + past participle', formula: 'have / has + past participle', explanation: 'Use the present perfect when a past action is important now or its exact time is not the focus.', examples: ['I have lost my key, so I cannot open the office.', 'She has completed the client summary.'] },
        { tone: 'sun', label: 'JUST · ALREADY · YET', title: 'Place common time words naturally', formula: 'have / has + just or already + past participle · past participle + yet', explanation: 'Use just for a very recent action, already for an earlier-than-expected result, and yet in questions and negatives when something is still expected.', examples: ['We have just received the request.', 'Have you sent the update yet?', 'I have already checked the figures.'] },
        { tone: 'blue', label: 'FOR · SINCE · EXPERIENCE', title: 'Show duration or experience up to now', formula: 'for + period · since + starting point · Have you ever…?', explanation: 'Use for with a length of time and since with the beginning of a period. Use ever and never for experience until now.', examples: ['I have worked here for three years.', 'She has known the client since 2024.', 'Have you ever led a presentation?'] },
        { tone: 'rose', label: 'CHOOSE THE VIEWPOINT', title: 'Compare the related tenses', formula: 'present result · finished past time · continuing activity', explanation: 'Use present perfect for a result now, past simple with a finished stated time, and present perfect continuous to emphasise an activity continuing up to now.', examples: ['I have finished the report.', 'I finished it yesterday.', 'I have been working on it all morning.'] },
        { tone: 'rose', label: 'COMMON TRANSFER PITFALLS', title: 'Avoid word-for-word time choices', formula: 'not: have + past form · not: present perfect + yesterday', explanation: 'Common slips are using a past form after have, adding a finished past time, or using the continuous form with a state such as know. Keep the time clue and verb type in view.', examples: ['I have gone, not I have went.', 'I sent it yesterday, not I have sent it yesterday.', 'I have known her for years, not I have been knowing her for years.'] }
      ], questions: [
        choice('g1', 'A client needs an answer now. Which update fits?', ['I have just checked the order reference.', 'I have just checked the order reference yesterday.', 'I just have checked the order reference.'], 0, 'Use “have just checked” for a very recent action that matters now.'),
        choice('g2', 'Which sentence fits a finished time?', ['We met the supplier last Thursday.', 'We have met the supplier last Thursday.', 'We have been meeting the supplier last Thursday.'], 0, '“Last Thursday” is a finished time, so use past simple.'),
        choice('g3', 'Which sentence describes a continuing work activity?', ['I have been preparing the slides since nine o’clock.', 'I have prepared the slides since nine o’clock.', 'I prepared the slides since nine o’clock.'], 0, 'Use the continuous form to focus on an activity that has continued up to now.'),
        choice('g4', 'Which sentence uses a state verb naturally?', ['I have known this client for two years.', 'I have been knowing this client for two years.', 'I knew this client for two years since 2024.'], 0, '“Know” is normally a state, so present perfect simple is the natural form.'),
        choice('g5', 'Which reply fits the question “Have you sent the document yet?”', ['Not yet, but I have already prepared it.', 'Not already, but I have prepared it yet.', 'I have not sent it yesterday.'], 0, 'Use “yet” at the end of a negative answer; “already” shows another part is complete.')
      ], guidedQuestions: [
        guided('gd1', 'Write one update about something you have just completed.', 'I have just finished the meeting notes.', 'Use have/has + just + past participle for a very recent result.'),
        guided('gd2', 'Write one sentence with for or since about an ongoing situation.', 'I have worked on this project for three months.', 'Use for with a length of time or since with a starting point.'),
        guided('gd3', 'Write two sentences: one about a result now and one about a finished past time.', 'I have completed the proposal. I sent it last Friday.', 'The first sentence focuses on the present result; the second names a finished time.')
      ] },
      vocabulary: { title: 'Useful words for progress and experience', intro: 'Use these ten words to talk about results, work experience, and changes that matter now.', cards, cloze: { title: 'Optional self-review: ten progress messages', intro: 'If you would like extra practice, complete each message with one word from the bank. Every sentence has one clear fit.', blanks: [
        { id: 'v1', before: 'Finishing the client presentation was a real ', placeholder: '_____', answer: 'achievement', after: '.' },
        { id: 'v2', before: 'The team has solved a difficult ', placeholder: '_____', answer: 'challenge', after: ' this week.' },
        { id: 'v3', before: 'I have had an ', placeholder: '_____', answer: 'opportunity', after: ' to lead the meeting.' },
        { id: 'v4', before: 'We have made a ', placeholder: '_____', answer: 'decision', after: ' about the new service.' },
        { id: 'v5', before: 'The new process has brought an ', placeholder: '_____', answer: 'improvement', after: ' in response time.' },
        { id: 'v6', before: 'She has taken ', placeholder: '_____', answer: 'responsibility', after: ' for the client account.' },
        { id: 'v7', before: 'The support team has found a ', placeholder: '_____', answer: 'solution', after: ' to the login problem.' },
        { id: 'v8', before: 'Completing the first phase has been an important ', placeholder: '_____', answer: ' for the team.' },
        { id: 'v9', before: 'Speaking in meetings has given me more ', placeholder: '_____', answer: 'confidence', after: '.' },
        { id: 'v10', before: 'There is a ', placeholder: '_____', answer: 'possibility', after: ' that the client has already replied.' }
      ] } },
      reading: { title: 'A project update with a present result', intro: 'Read the update and notice how the writer separates recent results, finished events, and work that is still continuing.', paragraphs: [
        'Our team has reached an important milestone this month. We have completed the first phase of the client project and have already shared the main results. The client has just asked for a short summary, so we are preparing one now.',
        'We started the project in September and have worked closely with the client since then. I have been coordinating the weekly calls for three months. This has given me more confidence because I have had several opportunities to explain our decisions and answer questions.',
        'Last Tuesday, we met the client at their office and discussed one technical challenge. We found a solution that afternoon. Since the meeting, the support team has been testing the solution, but the client has not received the final report yet. We expect to send it tomorrow.'
      ], questions: [
        choice('r1', 'What has the team completed?', ['The first phase of the project', 'The final report', 'All technical testing'], 0),
        choice('r2', 'Read and decide: the writer began coordinating weekly calls in September.', ['False', 'True'], 0, 'The project began in September, but the writer has coordinated calls for three months.'),
        choice('r3', 'Why has the writer gained more confidence?', ['They have had chances to explain decisions and answer questions.', 'They have finished technical testing.', 'They met the client last Tuesday.'], 0),
        choice('r4', 'When did the team find a solution?', ['Last Tuesday afternoon', 'At the start of September', 'Tomorrow'], 0),
        choice('r5', 'What has the support team been doing since the meeting?', ['Testing the solution', 'Writing the final report', 'Preparing the weekly calls'], 0)
      ] },
      dialogues: { title: 'Present-perfect review conversations', intro: 'Follow three realistic conversations. The choices review natural use without creating a new assignment.', conversations },
      listening: { title: 'Listening review: four conversations', intro: 'Listen to short conversations, then use the questions below as an optional review of meaning and recent experience.', source: { title: 'Four conversations — British Council LearnEnglish', description: 'Four short everyday conversations, including a job interview conversation that uses the present perfect to describe a current impression.', url: 'https://learnenglish.britishcouncil.org/free-resources/listening/a2/four-conversations' }, questions: [
        choice('l1', 'In conversation A, what does the woman think?', ['She thinks she has got the job.', 'She thinks she has missed the interview.', 'She thinks the interview was cancelled.'], 0),
        choice('l2', 'Why does she feel positive?', ['There were not many other people there.', 'She has worked for the company before.', 'The interview lasted all day.'], 0),
        choice('l3', 'Where did the woman in conversation B go?', ['A museum', 'A client office', 'A school'], 0),
        choice('l4', 'Who took the old photo in conversation C?', ['Barry', 'The woman’s father', 'The man’s mother'], 0),
        choice('l5', 'Read and decide: the group in conversation D already has four people.', ['True', 'False'], 0, 'The woman explains that there are already four people in the group.')
      ] },
      writing: { title: 'Optional review: write a progress update', intro: 'If useful, write a short update about a task, work experience, or a plan that is still in progress.', prompt: 'Write 5–7 sentences. Include one present result, one sentence with for or since, one sentence with just, already, or yet, and one finished-time past-simple sentence.', checklist: ['Use have or has + a past participle at least twice.', 'Use for or since correctly once.', 'Use a finished past time with past simple once.', 'Keep the update practical and clear.'] },
      finalTest: { title: 'Optional review in real situations', intro: 'These fifteen review items are here for independent revision; there is no deadline or new assignment attached.', groups: finalGroups }
    }
  }
};
