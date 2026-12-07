// Edit this file to change questions. Keep ids stable once you have data.
export const GROUPS = ['Entrepreneur', 'Employee', 'Student', 'Other'];
export const REGIONS = ['Nigeria', 'Other Africa', 'USA / Canada', 'UK / Europe', 'Middle East / Asia', 'Other'];

export const SECTIONS = [
  { id: 'ctx', title: 'Their workflow', mins: 2 },
  { id: 'pain', title: 'Frustrations', mins: 2.5 },
  { id: 'idea', title: 'The assistant idea', mins: 2 },
  { id: 'grow', title: 'Visibility and growth', mins: 2.5 },
  { id: 'trust', title: 'Trust and price', mins: 2.5 },
];

export const PAY = ['$0', 'Under $5', '$5–10', '$10–20', '$20–50', '$50+'];
export const PAY_MID = { '$0': 0, 'Under $5': 3, '$5–10': 7.5, '$10–20': 15, '$20–50': 35, '$50+': 60 };

const E = 'Entrepreneur', P = 'Employee', S = 'Student', O = 'Other';

export const QUESTIONS = [
  // ---- Entrepreneurs
  { id: 'e_manage', sec: 'ctx', g: [E], multi: true, q: 'How do you keep track of customers, orders and appointments today?', opts: ['WhatsApp / DMs', 'Notebook / paper', 'Spreadsheet', 'Business software', 'My memory'] },
  { id: 'e_time', sec: 'ctx', g: [E], multi: true, q: 'Which tasks eat most of your week?', opts: ['Replying to customers', 'Invoices and chasing payments', 'Scheduling', 'Records and reports', 'Social media content', 'Follow-ups'] },
  { id: 'e_frust', sec: 'pain', g: [E], q: 'Biggest frustration in running the business?', opts: ['Forgetting follow-ups', 'Chasing payments', 'Disorganised records', 'Too many messages', 'Not enough hours'] },
  { id: 'e_lost', sec: 'pain', g: [E], q: 'Ever lost a customer or deal because you forgot to follow up?', opts: ['Often', 'Sometimes', 'Rarely', 'Never'] },
  { id: 'e_spend', sec: 'pain', g: [E], q: 'What do you spend monthly on business software?', opts: ['$0', 'Under $10', '$10–30', '$30–100', '$100+'] },
  { id: 'e_delegate', sec: 'idea', g: [E], q: 'With a 24/7 virtual employee, what do you hand over first?', opts: ['Customer enquiries', 'Invoices and documents', 'Payment reminders', 'Business insights', 'Scheduling and reminders'] },
  { id: 'e_kill', sec: 'idea', g: [E], q: 'If you could remove ONE admin task forever, which?', probe: 'This is your possible first killer feature.', opts: ['Invoicing', 'Follow-ups', 'Bookkeeping / records', 'Customer replies', 'Scheduling'] },
  // ---- Entrepreneurs: visibility, online presence, leads, gaps
  { id: 'g_find', sec: 'grow', g: [E], multi: true, q: 'Where do new customers find you today?', opts: ['Referrals', 'Instagram', 'Facebook', 'WhatsApp status', 'Google Search / Maps', 'Walk-ins', 'Paid ads', 'LinkedIn'] },
  { id: 'g_post', sec: 'grow', g: [E], q: 'How often do you post for the business?', opts: ['Daily', 'Weekly', 'Rarely', 'Never'] },
  { id: 'g_block', sec: 'grow', g: [E], multi: true, q: 'What stops you posting more?', opts: ['No time', "Don't know what to post", 'No design skills', "Can't stay consistent", "I don't see results"] },
  { id: 'g_reply', sec: 'grow', g: [E], q: 'How fast do you reply to a new enquiry?', opts: ['Within 1 hour', 'Same day', 'Next day or later'] },
  { id: 'g_lead', sec: 'grow', g: [E], q: "What happens to a lead who doesn't buy right away?", opts: ['I follow up', 'I forget', 'It gets lost in chats', 'I track it in a sheet'] },
  { id: 'g_have', sec: 'grow', g: [E], multi: true, q: 'Which of these do you already have?', opts: ['Google Business Profile', 'Website', 'Reviews / testimonials', 'Customer list', 'None of these'] },
  { id: 'g_ads', sec: 'grow', g: [E], q: 'Have you paid for ads or marketing help?', opts: ['Never', 'Yes, it worked', 'Yes, wasted money'] },
  { id: 'g_gap', sec: 'grow', g: [E], q: 'Biggest gap in your profession?', probe: 'Ask: what do competitors do badly that you wish you could fix? Put the answer in notes.', opts: ['Slow replies', 'No follow-up', 'Invisible online', 'No proof or reviews', 'Price undercutting', 'Payment delays'] },
  { id: 'g_post_ok', sec: 'grow', g: [E], q: 'Would you let an assistant post and reply for you?', opts: ['Yes, after my approval', 'Drafts only', 'No'] },
  // ---- Employees (and Other)
  { id: 'p_plan', sec: 'ctx', g: [P, O], multi: true, q: 'How do you plan your day and track deadlines?', opts: ['Calendar app', 'To-do app', 'Paper notes', 'WhatsApp / self-messages', 'My memory'] },
  { id: 'p_tools', sec: 'ctx', g: [P, O], multi: true, q: 'Which tools do you use to stay organised?', opts: ['Google Workspace', 'Microsoft 365', 'Slack / Teams', 'Notion / Trello / Asana', 'None really'] },
  { id: 'p_drain', sec: 'pain', g: [P, O], q: 'What drains the most time from important work?', opts: ['Email', 'Meetings', 'Reports and admin', 'Switching between tools', 'Chasing people'] },
  { id: 'p_forget', sec: 'pain', g: [P, O], q: 'What do you forget most often?', opts: ['Deadlines', 'Follow-ups', 'Meeting action points', 'Personal errands', 'Small details'] },
  { id: 'p_notes', sec: 'pain', g: [P, O], q: 'How do you capture meeting notes and actions?', opts: ['Type manually', 'Handwritten', 'Recording / AI tool', "I don't"] },
  { id: 'p_brief', sec: 'idea', g: [P, O], multi: true, q: 'Your assistant prepares your morning. What should it show?', opts: ["Today's schedule", 'Pending tasks', 'Priority emails', 'Deadlines', 'Draft replies ready'] },
  { id: 'p_mode', sec: 'idea', g: [P, O], q: 'Should it wait for instructions or remind you proactively?', opts: ['Wait for me', 'Proactive', 'A mix'] },
  // ---- Students
  { id: 's_org', sec: 'ctx', g: [S], multi: true, q: 'How do you organise assignments and notes?', opts: ['Notes app', 'Paper', 'WhatsApp / Telegram', 'Nothing, ad hoc'] },
  { id: 's_ai', sec: 'ctx', g: [S], multi: true, q: 'Which AI tools do you use for study?', opts: ['ChatGPT', 'Gemini', 'Claude', 'Copilot', 'None'] },
  { id: 's_challenge', sec: 'pain', g: [S], q: 'Biggest study challenge?', opts: ['Procrastination', 'Understanding topics', 'Time management', 'Exam preparation', 'Messy notes'] },
  { id: 's_dislike', sec: 'pain', g: [S], multi: true, q: 'What do you dislike about AI for studying?', opts: ['Wrong answers', 'Forgets my context', 'Too generic', 'Cost', 'Worry about cheating flags'] },
  { id: 's_stuck', sec: 'pain', g: [S], q: "When you don't understand a topic, you…", opts: ['Watch YouTube', 'Ask AI', 'Ask classmates', 'Ask the lecturer', 'Google / books'] },
  { id: 's_feat', sec: 'idea', g: [S], multi: true, q: 'Which would you actually use?', opts: ['Study schedule', 'Notes → quiz questions', 'Deadline reminders', 'Explain using my own notes', 'Progress tracking'] },
  { id: 's_memory', sec: 'idea', g: [S], q: 'An assistant that remembers your courses and goals?', opts: ['Love it', 'Maybe', 'No'] },
  // ---- Everyone
  { id: 't_worry', sec: 'trust', q: 'Biggest worry about an AI personal assistant?', probe: 'Ask: worst case if someone got into it? Let them finish.', opts: ['Data leaks', 'Company reads my data', 'Wrong actions', 'Cost / dependence', 'No worries'] },
  { id: 't_access', sec: 'trust', multi: true, q: 'Which would you trust it with?', opts: ['Emails', 'Documents', 'Financial info', 'Family / personal life', 'Nothing'] },
  { id: 't_ctrl', sec: 'trust', multi: true, q: 'Which controls matter to you?', opts: ['Choose what it remembers', 'Delete-everything button', 'Approve every action', 'Encrypted from the provider'] },
  { id: 'pay', sec: 'trust', q: 'What would you pay per month if it saved real time?', opts: PAY },
  { id: 'plan', sec: 'trust', q: 'Personal subscription or business / team plan?', opts: ['Personal', 'Business / team', 'Not sure'] },
  { id: 't_beta', sec: 'trust', q: 'Would you test an early version?', probe: 'If yes, put contact in notes.', opts: ['Yes', 'Maybe', 'No'] },
];
