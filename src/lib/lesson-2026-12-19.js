const choice = (id, prompt, options, answer, explanation) => ({ id, prompt, options, answer, explanation });
const fill = (id, prompt, answer, explanation) => ({ id, type: 'fill', prompt, answer, explanation });
const order = (id, prompt, words, answer, explanation) => ({ id, type: 'order', prompt, words, answer, explanation });
const match = (id, prompt, pairs, explanation) => ({ id, type: 'match', prompt, pairs, explanation });
const guided = (id, prompt, modelAnswer, explanation) => ({ id, type: 'guided', prompt, modelAnswer, explanation });

const cards = [
  ['focus', 'careful attention given to one task or goal', 'The team has kept its focus on the customer request.', 'Focus is careful attention on what matters.'],
  ['effort', 'the energy used to do something well', 'She has put a lot of effort into the presentation.', 'Effort is the energy you put into a task.'],
  ['workload', 'the amount of work a person must do', 'My workload has been heavy this week.', 'Workload is the amount of work you have.'],
  ['routine', 'the usual way of doing something regularly', 'Our morning routine has helped the team start on time.', 'A routine is a usual repeated way of doing something.'],
  ['duration', 'the length of time that something lasts', 'The meeting has had a shorter duration than usual.', 'Duration means how long something lasts.'],
  ['capacity', 'the amount that a person or system can manage', 'The team has reached its capacity for new tasks.', 'Capacity is the amount someone or something can manage.'],
  ['ongoing', 'continuing and not finished', 'The support team has been working on an ongoing issue.', 'Ongoing means continuing and not yet finished.'],
  ['progress', 'movement towards completing something', 'We have made steady progress on the project.', 'Progress is movement towards a goal.'],
  ['status', 'the current condition or stage of something', 'The manager has asked for the current status of the order.', 'Status tells you the current condition or stage.'],
  ['delay', 'a period of waiting that makes something late', 'There has been a delay because the supplier has not replied.', 'A delay is a wait that makes something late.']
].map(([word, definition, example, backNote]) => ({ id: word, word, definition, example, backNote }));

const conversations = [
  { id: 'project-status', title: 'A project status update', scenario: 'You are giving a colleague a short update before a meeting.', partner: 'Mina', turns: [
    { prompt: 'Have you sent the status update yet?', options: ['Yes, I have just sent it to the group.', 'Yes, I have just sent it yesterday.', 'Yes, I just have sent it to the group.'], answer: 0 },
    { prompt: 'When did you finish the update?', options: ['I finished it this morning.', 'I have finished it this morning.', 'I have been finishing it this morning.'], answer: 0 },
    { prompt: 'What has the team completed?', options: ['We have completed the research stage.', 'We completed the research stage since Monday.', 'We have been completed the research stage.'], answer: 0 },
    { prompt: 'What is the current status of the client reply?', options: ['They have not replied yet.', 'They did not reply yet.', 'They have not replied yesterday.'], answer: 0 },
    { prompt: 'What have you been doing this afternoon?', options: ['I have been preparing the next steps.', 'I have prepared the next steps all afternoon.', 'I have been prepared the next steps.'], answer: 0 }
  ] },
  { id: 'busy-morning', title: 'A busy morning', scenario: 'You and a colleague are reviewing the work that is still in progress.', partner: 'Arda', turns: [
    { prompt: 'Why are you tired?', options: ['I have been checking customer requests all morning.', 'I have checked customer requests all morning.', 'I have been checked customer requests all morning.'], answer: 0 },
    { prompt: 'Have you solved the login issue?', options: ['Yes, I have found a solution.', 'Yes, I have been finding a solution.', 'Yes, I found a solution since nine.'], answer: 0 },
    { prompt: 'How long have you been working on the new routine?', options: ['I have been testing it for two weeks.', 'I have been testing it since two weeks.', 'I tested it for two weeks ago.'], answer: 0 },
    { prompt: 'Did the client mention a delay?', options: ['Yes, they mentioned it in yesterday’s call.', 'Yes, they have mentioned it in yesterday’s call.', 'Yes, they have been mentioning it yesterday.'], answer: 0 },
    { prompt: 'Is the work finished now?', options: ['No, the work is still ongoing.', 'No, the work has still ongoing.', 'No, the work is still being ongoing.'], answer: 0 }
  ] },
  { id: 'handover', title: 'A clear handover', scenario: 'You are explaining your work to a colleague who will continue the task.', partner: 'Elif', turns: [
    { prompt: 'What has changed since the last update?', options: ['We have made steady progress on the request.', 'We made steady progress since the last update.', 'We have been made steady progress.'], answer: 0 },
    { prompt: 'What did you do on Tuesday?', options: ['I spoke to the supplier about the delay.', 'I have spoken to the supplier on Tuesday.', 'I have been speaking to the supplier on Tuesday.'], answer: 0 },
    { prompt: 'What have you been focusing on this week?', options: ['I have been focusing on the final checks.', 'I have focused on the final checks this week yesterday.', 'I have been focused on the final checks.'], answer: 0 },
    { prompt: 'Has the workload been manageable?', options: ['Yes, but we have reached our capacity today.', 'Yes, but we reached our capacity since today.', 'Yes, but we have been reached our capacity today.'], answer: 0 },
    { prompt: 'What should I do next?', options: ['Please check the current status before you contact the client.', 'Please have checked the current status before you contact the client.', 'Please have been checking the current status before you contact the client.'], answer: 0 }
  ] }
];

const finalGroups = [
  { id: 'focus', label: '01–03 · FOCUS', title: 'Choose the useful update', questions: [
    choice('c1', 'A manager wants an update now. Which sentence fits?', ['I have completed the first review.', 'I have completed the first review yesterday.', 'I have been completed the first review.'], 0, 'Use have/has + past participle for a completed result that matters now.'),
    choice('c2', 'Which message names a finished past time naturally?', ['We spoke to the supplier last Friday.', 'We have spoken to the supplier last Friday.', 'We have been speaking to the supplier last Friday.'], 0, '“Last Friday” is a finished time, so past simple is the natural choice.'),
    choice('c3', 'Which sentence emphasises an activity continuing until now?', ['I have been checking the details since nine.', 'I have checked the details since nine.', 'I have been checked the details since nine.'], 0, 'Have/has been + -ing highlights an activity that began earlier and continues up to now.')
  ] },
  { id: 'complete', label: '04–06 · COMPLETE', title: 'Complete clear work messages', questions: [
    fill('f1', '“The team has been working on the request _____ Monday.”', 'since', 'Use “since” with the starting point of a period.'),
    fill('f2', '“I have been preparing the summary _____ two hours.”', 'for', 'Use “for” with the length of a period.'),
    fill('f3', '“Have you checked the current status _____?”', 'yet', 'Use “yet” at the end of a question when something is expected but has not happened.')
  ] },
  { id: 'build', label: '07–09 · BUILD', title: 'Build a natural reply', questions: [
    order('o1', 'Put together a result-now update.', ['I', 'have', 'already', 'sent', 'the', 'status', 'update.'], ['I', 'have', 'already', 'sent', 'the', 'status', 'update.'], 'Place “already” between have/has and the past participle.'),
    order('o2', 'Put together a continuous activity update.', ['She', 'has', 'been', 'working', 'on', 'the', 'issue', 'all', 'morning.'], ['She', 'has', 'been', 'working', 'on', 'the', 'issue', 'all', 'morning.'], 'Use has been + -ing to emphasise the activity up to now.'),
    order('o3', 'Put together a finished-time message.', ['We', 'met', 'the', 'client', 'on', 'Tuesday.'], ['We', 'met', 'the', 'client', 'on', 'Tuesday.'], 'Use past simple with a stated finished time such as “on Tuesday”.')
  ] },
  { id: 'match', label: '10–12 · MATCH', title: 'Match the message to its focus', questions: [
    match('m1', 'Match each message to what it highlights.', [{ left: 'I have finished the proposal.', right: 'a completed result now' }, { left: 'I have been writing the proposal.', right: 'the activity up to now' }], 'Present perfect simple focuses on the result; present perfect continuous focuses on the activity.'),
    match('m2', 'Match each time phrase to its use.', [{ left: 'for three hours', right: 'a length of time' }, { left: 'since Tuesday', right: 'a starting point' }], 'Use “for” with a duration and “since” with a starting point.'),
    match('m3', 'Match each sentence to its time view.', [{ left: 'I have sent the invoice.', right: 'time is not stated' }, { left: 'I sent the invoice yesterday.', right: 'finished past time is stated' }], 'The stated finished time “yesterday” requires past simple.')
  ] },
  { id: 'reply', label: '13–15 · REPLY', title: 'Choose a helpful correction', questions: [
    choice('r1', 'A colleague says: “I have sent the file last night.” Which correction fits?', ['Say “I sent the file last night.”', 'Say “I have been sending the file last night.”', 'Say “I have sent the file since last night.”'], 0, '“Last night” is a finished time, so use past simple.'),
    choice('r2', 'A colleague says: “I have been knowing the client for years.” Which correction fits?', ['Say “I have known the client for years.”', 'Say “I have been known the client for years.”', 'Say “I knew the client since years.”'], 0, '“Know” is normally a state verb, so present perfect simple is natural here.'),
    choice('r3', 'A colleague says: “I have been preparing the slides all morning.” What does the sentence emphasise?', ['The preparation activity up to now', 'A finished meeting last week', 'The exact number of slides completed'], 0, 'Present perfect continuous emphasises the activity and its duration up to now.')
  ] }
];

export const december19Lesson = {
  '2026-12-19-q7m4p8r2v6c9': {
    sections: {
      notes: { title: 'Present perfect and continuing work', intro: 'Use this homework to review present perfect, choose past simple for a finished time, and introduce present perfect continuous for an activity that matters now.', items: [
        { kicker: 'RESULT', title: 'Present perfect', text: 'Use have or has + past participle when a past action is important now: I have sent the update.' },
        { kicker: 'TIME CLUE', title: 'Past simple', text: 'Use past simple when you name a finished time: I sent the update yesterday.' },
        { kicker: 'ACTIVITY', title: 'Present perfect continuous', text: 'Use have or has been + -ing to focus on an activity continuing up to now: I have been preparing the update all morning.' },
        { kicker: 'CHOICE', title: 'Result or process?', text: 'Compare I have completed the report with I have been working on the report. The first highlights the result; the second highlights the activity.' }
      ] },
      grammar: { title: 'Results, finished times, and continuing activities', intro: 'Choose the form by asking what your message needs to highlight: a result now, a finished time, or an activity that has continued until now.', rules: [
        { tone: 'mint', label: 'PRESENT RESULT', title: 'Use have/has + past participle', formula: 'have / has + past participle', explanation: 'Use present perfect for a result now, a recent action, or experience when the exact finished time is not the focus.', examples: ['I have completed the summary.', 'She has already checked the figures.'] },
        { tone: 'sun', label: 'FINISHED TIME', title: 'Use past simple with a stated finished time', formula: 'past simple + yesterday / last week / on Tuesday', explanation: 'Use past simple when the message gives a completed time in the past.', examples: ['I completed the summary yesterday.', 'She checked the figures on Tuesday.'] },
        { tone: 'blue', label: 'CONTINUING ACTIVITY', title: 'Use have/has been + -ing', formula: 'have / has been + verb-ing', explanation: 'Use present perfect continuous to focus on an activity that started earlier and continues up to now, or has a visible recent effect.', examples: ['I have been preparing the slides since nine.', 'They have been testing the new process all week.'] },
        { tone: 'rose', label: 'RESULT OR PROCESS', title: 'Choose the focus you need', formula: 'I have completed it. · I have been working on it.', explanation: 'Present perfect simple highlights a completed result. Present perfect continuous highlights the activity, its duration, or evidence of recent work.', examples: ['We have solved the issue.', 'We have been working on the issue all morning.'] },
        { tone: 'mint', label: 'TIME AND VERB TYPE', title: 'Use for, since, and natural state verbs', formula: 'for + period · since + start · know → simple', explanation: 'Use for with a length of time and since with a starting point. State verbs such as know normally use present perfect simple, not continuous.', examples: ['I have been working here for two years.', 'I have known the client since 2024.'] }
      ], questions: [
        choice('g1', 'A colleague needs the current result. Which update fits?', ['I have completed the first review.', 'I have completed the first review yesterday.', 'I have been completed the first review.'], 0, 'Use have + past participle for a completed action with a result that matters now.'),
        choice('g2', 'Which sentence fits a finished time?', ['We spoke to the supplier last Friday.', 'We have spoken to the supplier last Friday.', 'We have been speaking to the supplier last Friday.'], 0, '“Last Friday” is a finished time, so past simple is the natural form.'),
        choice('g3', 'You started at 9:00 and you are still checking requests. Which update fits?', ['I have been checking requests since nine.', 'I have checked requests since nine.', 'I have been checked requests since nine.'], 0, 'Use have been + -ing to focus on the activity continuing from nine until now.'),
        choice('g4', 'Which update focuses on a finished result?', ['We have solved the login issue.', 'We have been solving the login issue.', 'We solved the login issue since this morning.'], 0, 'The simple form highlights the result: the issue is solved now.'),
        choice('g5', 'Which sentence uses a state verb naturally?', ['I have known this client for two years.', 'I have been knowing this client for two years.', 'I knew this client for two years since 2024.'], 0, '“Know” is normally a state verb, so present perfect simple is natural here.')
      ], guidedQuestions: [
        guided('gd1', 'Write one current update about something you have completed.', 'I have completed the client summary.', 'Use have/has + past participle to show a completed result now.'),
        guided('gd2', 'Write one sentence about a task you have been doing for a period of time.', 'I have been preparing the meeting notes for an hour.', 'Use have/has been + -ing and “for” with a length of time.'),
        guided('gd3', 'Write two short messages: one about a finished time and one about an activity continuing until now.', 'I spoke to the client on Tuesday. I have been preparing the next steps since then.', 'Use past simple for the finished Tuesday event and present perfect continuous for the activity from then until now.')
      ] },
      vocabulary: { title: 'Useful words for steady work', intro: 'Use these ten words to talk clearly about activities, current results, and progress at work or in everyday plans.', cards, cloze: { title: 'Ten clear project messages', intro: 'Complete each message with one word from the bank. Each sentence has one clear fit.', blanks: [
        { id: 'v1', before: 'The team has kept its ', placeholder: '_____', answer: 'focus', after: ' on the customer request.' },
        { id: 'v2', before: 'She has put a lot of ', placeholder: '_____', answer: 'effort', after: ' into the presentation.' },
        { id: 'v3', before: 'My ', placeholder: '_____', answer: 'workload', after: ' has been heavy this week.' },
        { id: 'v4', before: 'Our morning ', placeholder: '_____', answer: 'routine', after: ' has helped the team start on time.' },
        { id: 'v5', before: 'The meeting has had a shorter ', placeholder: '_____', answer: 'duration', after: ' than usual.' },
        { id: 'v6', before: 'The team has reached its ', placeholder: '_____', answer: 'capacity', after: ' for new tasks.' },
        { id: 'v7', before: 'The support team has been working on an ', placeholder: '_____', answer: 'ongoing', after: ' issue.' },
        { id: 'v8', before: 'We have made steady ', placeholder: '_____', answer: 'progress', after: ' on the project.' },
        { id: 'v9', before: 'The manager has asked for the current ', placeholder: '_____', answer: 'status', after: ' of the order.' },
        { id: 'v10', before: 'There has been a ', placeholder: '_____', answer: 'delay', after: ' because the supplier has not replied.' }
      ] } },
      reading: { title: 'A busy launch week', intro: 'Read the update. Notice the difference between a completed result, a dated past event, and work that is still continuing.', paragraphs: [
        'Our team has made steady progress on the new service launch. We have completed the customer research and have already shared the main findings with the manager. The current status is positive, although there has been one small delay with the supplier.',
        'Last Wednesday, we met the client to discuss the launch date. They asked for a shorter presentation and clearer examples. After that meeting, we changed the schedule and sent a new plan that afternoon. The client has not confirmed the final time yet.',
        'Since the meeting, I have been preparing the presentation materials and the support team has been checking the final details. My workload has been heavy, but the routine has helped me keep my focus. We have reached an important stage, and the team is ready to continue when the client replies.'
      ], questions: [
        choice('r1', 'What has the team completed?', ['The customer research', 'The final client meeting', 'The supplier delivery'], 0),
        choice('r2', 'Read and decide: the client confirmed the final time on Wednesday.', ['False', 'True'], 0, 'The text says the client has not confirmed the final time yet.'),
        choice('r3', 'Why did the team change the schedule?', ['The client asked for a shorter presentation and clearer examples.', 'The supplier cancelled the launch.', 'The manager left the team.'], 0),
        choice('r4', 'When did the team send the new plan?', ['That afternoon after the Wednesday meeting', 'Before the customer research', 'After the client confirmed the final time'], 0),
        choice('r5', 'What has the support team been doing since the meeting?', ['Checking the final details', 'Writing customer research', 'Choosing a new supplier'], 0)
      ] },
      dialogues: { title: 'Clear work conversations', intro: 'Start each conversation and choose the reply that fits the message and time clue.', conversations },
      listening: { title: 'Listening: meeting an old friend', intro: 'Listen to the British Council conversation. It uses natural examples of finished past events, present situations, and duration up to now.', source: { title: 'Meeting an old friend — British Council LearnEnglish', description: 'A conversation between two old friends. Listen for “I’ve been back … for almost five months” and other time details.', url: 'https://learnenglish.britishcouncil.org/free-resources/listening/b1/meeting-old-friend' }, questions: [
        choice('l1', 'How long have Patrick and Selina not seen each other?', ['At least fifteen years', 'Five months', 'Ten years'], 0),
        choice('l2', 'Where did Selina live for a couple of years?', ['London', 'Manchester', 'Liverpool'], 0),
        choice('l3', 'How long has Selina been back?', ['Almost five months', 'Almost fifteen years', 'Two years'], 0),
        choice('l4', 'What has Patrick just celebrated?', ['His tenth wedding anniversary', 'A new job in London', 'His daughter’s birthday'], 0),
        choice('l5', 'What does Patrick invite Selina to do?', ['Come round to his house', 'Move to London', 'Start a new job'], 0)
      ] },
      writing: { title: 'Write a practical update', intro: 'Write a short, useful update about a task, an everyday plan, or something you have been doing recently.', prompt: 'Write 5–7 sentences. Include one present-perfect result, one past-simple sentence with a finished time, and one present-perfect-continuous sentence about an activity that is continuing or has a visible recent effect.', checklist: ['Use have or has + past participle once for a result now.', 'Use a clear finished time with past simple once.', 'Use have or has been + -ing once.', 'Keep the update realistic and easy to follow.'] },
      finalTest: { title: 'Real-life review', intro: 'Use these fifteen short situations to practise choosing a natural message.', groups: finalGroups }
    }
  }
};
