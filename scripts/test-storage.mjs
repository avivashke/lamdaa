import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'gefen-storage-test-'));
process.env.DATA_DIR = dataDir;
process.env.AUTH_TOKEN_SECRET = 'test-auth-token-secret-at-least-32-characters';
process.env.ADMIN_USERNAME = 'teacher';
process.env.ADMIN_PASSWORD = 'test-admin-password';
process.env.ADMIN_SESSION_SECRET = 'test-admin-session-secret-at-least-32-characters';
process.env.WHATSAPP_AUTOSEND_SECRET = 'test-autosend-secret-at-least-24-chars';
process.env.AI_PROXY_URL = 'https://ai.example/v1';
delete process.env.NETLIFY;
delete process.env.NETLIFY_SITE_ID;
delete process.env.AWS_LAMBDA_FUNCTION_NAME;

const {
  collectDueParentReports,
  computeReportScheduleStatus,
  executeAiCompletion,
  getAllStudents,
  handleActivateStudent,
  handleAdaptiveBooster,
  handleAdminAdvanceModuleStage,
  handleAdminApproveNextCurriculum,
  handleAdminGetWhatsAppReports,
  handleAdminLogin,
  handleAdminCurriculumReports,
  handleAdminGenerateCurriculum,
  handleAdminGetAiModels,
  handleAdminImpersonateStudent,
  handleAdminOptimizeStudent,
  handleAdminResetCode,
  handleAdminSaveAiModels,
  handleAdminSaveWhatsAppReports,
  handleAdminStudents,
  handleAdminTestAiModel,
  handleAdvanceModuleStage,
  handleAiChat,
  handleAutomationBotCommand,
  handleAutomationBotStatus,
  handleAutomationContactSent,
  handleAutomationReportSent,
  handleConfig,
  handleContactWhatsAppMessage,
  handleContactWhatsAppStatus,
  handleGetCurriculum,
  handleMe,
  handleGetProgress,
  handleLogin,
  handleSaveProgress,
  handleStudentSaveParentPhones,
  isReportDue,
  normalizeWhatsAppPhone,
  refreshAiTarget,
  resetAiProviderHealth,
  resolveCaller,
  resolveConfiguredParents,
} = await import('../server/app.js');
const {
  compareAndSetProgressRecord,
  getAppSetting,
  getProgressRecord,
  getStudentRecord,
  setAppSetting,
} = await import('../server/storage.js');
const { STUDENTS } = await import('../server/students.js');
refreshAiTarget();
assert.deepEqual(
  STUDENTS.map(({ username, level, targetLevel, gender, interests }) => ({ username, level, targetLevel, gender, interests })),
  [
    { username: 'גפן', level: 'A1', targetLevel: undefined, gender: 'female', interests: ['ריקוד', 'חיות', 'טבע'] },
    { username: 'בארי', level: 'A2', targetLevel: 'B1', gender: 'male', interests: ['כדורגל', 'ספורט', 'חיות', 'טבע', 'מדע', 'עובדות מעניינות', 'העולם'] },
    { username: 'שקד', level: 'A1', targetLevel: undefined, gender: 'female', interests: ['ריקוד', 'חיות', 'טבע'] },
    { username: 'מעיין', level: 'A1', targetLevel: undefined, gender: 'male', interests: ['חיות', 'טבע', 'עובדות מעניינות', 'העולם', 'הומור'] },
    { username: 'הדר', level: 'A2', targetLevel: 'B1', gender: 'male', interests: ['ספורט', 'עובדות מעניינות', 'מדע', 'טבע', 'העולם'] },
    { username: 'מיה', level: 'A1', targetLevel: undefined, gender: 'female', interests: [] },
    { username: 'יולי', level: 'B1', targetLevel: undefined, gender: 'female', interests: ['cocina', 'negocios', 'arquitectura', 'moda'] },
    { username: 'אביב', level: 'A2', targetLevel: undefined, gender: 'male', interests: [] },
    { username: 'מילא', level: 'Pre-A1', targetLevel: 'A1', gender: 'female', interests: ['חיות', 'ציור ויצירה', 'משחקים', 'משפחה וחברים'] },
    { username: 'מיה ש.', level: 'A1', targetLevel: undefined, gender: 'female', interests: ['חיות', 'טבע', 'סיפורים', 'מוזיקה', 'משחקים'] },
  ],
);
assert.equal(STUDENTS.find((student) => student.key === 'YULI')?.nativeLanguage, 'Spanish');
assert.equal(STUDENTS.find((student) => student.key === 'YULI')?.uiLanguage, 'es');
assert.equal(STUDENTS.find((student) => student.key === 'YULI')?.learningLanguage, 'English');
assert.equal(STUDENTS.find((student) => student.key === 'AVIV')?.uiLanguage, 'he');
assert.equal(STUDENTS.find((student) => student.key === 'AVIV')?.learningLanguage, 'French');
assert.equal(STUDENTS.find((student) => student.key === 'MILA')?.level, 'Pre-A1');
assert.equal(STUDENTS.find((student) => student.key === 'MILA')?.learningLanguage, 'English');
assert.equal(STUDENTS.find((student) => student.key === 'MIA_SHIRAN')?.username, 'מיה ש.');
assert.equal(STUDENTS.find((student) => student.key === 'MIA_SHIRAN')?.learningLanguage, 'English');

function generatedCurriculum(title, level = 'A1') {
  const words = ['apple', 'book', 'chair', 'dance', 'egg', 'friend'].map((en) => ({
    en, he: `${en} בעברית`, ex: `I see a ${en}.`, exHe: `אני רואה ${en} בעברית.`,
  }));
  return {
    title,
    level,
    units: Array.from({ length: 4 }, (_, index) => ({
      title: `Unit ${index + 1}`,
      he: `יחידה ${index + 1}`,
      lead: 'תיאור קצר',
      icon: '📘',
      canDo: ['מטרה ראשונה', 'מטרה שנייה'],
      fact: 'עובדה קצרה',
      rules: [{
        title: 'כלל דקדוק',
        short: 'סיכום',
        formula: 'Subject + verb',
        body: 'הסבר',
        examples: [{ en: 'I am ready.', he: 'אני מוכנה.' }, { en: 'You are ready.', he: 'את מוכנה.' }],
        mistake: 'שגיאה נפוצה',
        hook: 'רמז לזכירה',
      }],
      words,
      reading: {
        title: `Reading ${index + 1}`,
        passage: 'A student visits a local shop to learn how it works. She asks questions, compares different products, and writes down useful details. After the visit, she explains what she learned to a friend and gives a reason for her favorite choice.',
        vocabulary: words.map(({ en }) => ({ en, he: `${en} בעברית` })),
        questions: [
          { q: 'Where does the student go?', options: ['A local shop', 'A large museum', 'A dance class'], answer: 'A local shop', why: 'הקטע מתאר ביקור בחנות מקומית.' },
          { q: 'What does she do after the visit?', options: ['She explains what she learned', 'She buys a new house', 'She forgets her notes'], answer: 'She explains what she learned', why: 'אחרי הביקור היא מספרת לחברה מה למדה.' },
        ],
      },
      grammar: [
        { type: 'mcq', ruleIndex: 0, q: 'מה נכון?', opts: ['I am ready.', 'I is ready.', 'I be ready.'], ans: 'I am ready.', why: 'הסבר', hint: 'רמז' },
        { type: 'type', ruleIndex: 0, q: 'כתבי משפט', ans: ['I am ready.'], why: 'הסבר', hint: 'רמז' },
        { type: 'scr', ruleIndex: 0, q: 'סדרי את המשפט', sentence: 'I am ready.', ans: ['I am ready.'], why: 'הסבר', hint: 'רמז' },
        { type: 'gap', ruleIndex: 0, q: 'השלימי', sentence: 'I ___ ready.', ans: ['am'], why: 'הסבר', hint: 'רמז' },
      ],
      scenario: {
        title: 'שיחה לתרגול',
        en: 'Practice conversation',
        who: 'Alex',
        role: 'חבר/ה',
        desc: 'תיאור תרחיש',
        focus: 'Be verb',
        opening: 'Hello! How are you?',
        openingHe: 'שלום! מה שלומך?',
        steps: Array.from({ length: 3 }, () => ({
          bot: 'What do you like?',
          he: 'מה את אוהבת?',
          suggestions: ['I like music.', 'I like books.', 'I like school.'],
        })),
        more: ['What is your name?', 'How old are you?', 'Where do you live?'],
      },
    })),
  };
}

let aiResult = generatedCurriculum('מסלול ראשון');
let aiRequestBody = null;
const originalFetch = globalThis.fetch;
globalThis.fetch = async (_url, options) => {
  aiRequestBody = JSON.parse(options.body);
  return new Response(JSON.stringify({
    choices: [{ message: { content: JSON.stringify(aiResult) } }],
  }), { status: 200, headers: { 'Content-Type': 'application/json' } });
};

async function call(handler, request = {}) {
  const response = {
    statusCode: 200,
    body: null,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(body) {
      this.body = body;
      return this;
    },
    setHeader() {},
  };
  await handler({
    headers: {},
    params: {},
    body: {},
    ...request,
  }, response);
  return response;
}

try {
  const adminLogin = await call(handleAdminLogin, {
    body: { username: 'teacher', password: 'test-admin-password' },
  });
  assert.equal(adminLogin.statusCode, 200);
  assert.equal(adminLogin.body.user.displayName, 'אביב');
  assert.equal(adminLogin.body.user.gender, 'male');
  const adminHeaders = { authorization: `Bearer ${adminLogin.body.token}` };

  const initialCode = await call(handleAdminResetCode, {
    headers: adminHeaders,
    params: { key: 'GEFEN' },
  });
  assert.equal(initialCode.statusCode, 200);
  assert.equal(initialCode.body.purpose, 'activation');
  assert.equal(initialCode.body.expires_at, null);

  const activated = await call(handleActivateStudent, {
    body: { username: 'גפן', code: initialCode.body.code, password: 'gefen-test-password' },
  });
  assert.equal(activated.statusCode, 200);
  assert.equal((await resolveCaller(`Bearer ${activated.body.token}`)).id, 'GEFEN');

  const yuliCode = await call(handleAdminResetCode, {
    headers: adminHeaders,
    params: { key: 'YULI' },
  });
  assert.equal(yuliCode.statusCode, 200);
  assert.equal(yuliCode.body.purpose, 'activation');
  const yuliActivated = await call(handleActivateStudent, {
    body: { username: 'יולי', code: yuliCode.body.code, password: 'yuli-test-password' },
  });
  assert.equal(yuliActivated.statusCode, 200);
  assert.equal(yuliActivated.body.user.level, 'B1');
  assert.equal(yuliActivated.body.user.targetLevel, 'B1');
  assert.equal(yuliActivated.body.user.gender, 'female');
  assert.equal(yuliActivated.body.user.nativeLanguage, 'Spanish');
  assert.equal(yuliActivated.body.user.uiLanguage, 'es');
  assert.equal(yuliActivated.body.user.learningLanguage, 'English');
  const yuliProgress = await call(handleSaveProgress, {
    headers: { authorization: `Bearer ${yuliActivated.body.token}` },
    body: { data: { xp: 7 }, client_updated_at: null },
  });
  assert.equal(yuliProgress.statusCode, 200);
  assert.equal((await getProgressRecord('YULI')).data.xp, 7);
  assert.equal(await getProgressRecord('GEFEN'), null);

  const avivCode = await call(handleAdminResetCode, {
    headers: adminHeaders,
    params: { key: 'AVIV' },
  });
  assert.equal(avivCode.statusCode, 200);
  const avivActivated = await call(handleActivateStudent, {
    body: { username: 'אביב', code: avivCode.body.code, password: 'aviv-test-password' },
  });
  assert.equal(avivActivated.statusCode, 200);
  assert.equal(avivActivated.body.user.level, 'A2');
  assert.equal(avivActivated.body.user.uiLanguage, 'he');
  assert.equal(avivActivated.body.user.learningLanguage, 'French');

  const missingAdminAuth = await call(handleAdminGetAiModels);
  assert.equal(missingAdminAuth.statusCode, 401);
  const savedModels = await call(handleAdminSaveAiModels, {
    headers: adminHeaders,
    body: {
      activeProviderId: 'groq-default',
      providers: [{
        id: 'groq-default',
        name: 'Groq',
        kind: 'groq',
        apiUrl: 'https://api.groq.com/openai/v1/chat/completions',
        model: 'llama-3.3-70b-versatile',
        apiKey: 'test-ai-key-secret',
      }],
    },
  });
  assert.equal(savedModels.statusCode, 200);
  assert.equal(savedModels.body.providers[0].hasApiKey, true);
  assert.equal(JSON.stringify(savedModels.body).includes('test-ai-key-secret'), false);
  assert.equal(JSON.stringify(await getAppSetting('ai-model-pool')).includes('test-ai-key-secret'), false);
  const preservedKey = await call(handleAdminSaveAiModels, {
    headers: adminHeaders,
    body: {
      activeProviderId: 'groq-default',
      providers: [{
        id: 'groq-default',
        name: 'Groq',
        kind: 'groq',
        apiUrl: 'https://api.groq.com/openai/v1/chat/completions',
        model: 'llama-3.3-70b-versatile',
        apiKey: '',
      }],
    },
  });
  assert.equal(preservedKey.statusCode, 200);
  assert.equal(preservedKey.body.providers[0].hasApiKey, true);
  const listedModels = await call(handleAdminGetAiModels, { headers: adminHeaders });
  assert.equal(listedModels.statusCode, 200);
  assert.equal(listedModels.body.providers[0].apiKey, undefined);
  assert.equal(JSON.stringify(listedModels.body).includes('test-ai-key-secret'), false);
  const publicConfig = await call(handleConfig);
  assert.equal(publicConfig.body.ai.enabled, true);
  assert.equal(publicConfig.body.ai.label, 'Groq');
  assert.equal(publicConfig.body.ai.model, 'llama-3.3-70b-versatile');
  assert.equal(publicConfig.body.storage, 'local');

  const rejectedHttpProvider = await call(handleAdminSaveAiModels, {
    headers: adminHeaders,
    body: {
      activeProviderId: 'groq-default',
      providers: [{
        id: 'groq-default',
        name: 'Unsafe',
        kind: 'openai-compatible',
        apiUrl: 'http://example.com/v1',
        model: 'test',
        apiKey: 'secret',
      }],
    },
  });
  assert.equal(rejectedHttpProvider.statusCode, 400);

  const modelTest = await call(handleAdminTestAiModel, {
    headers: adminHeaders,
    body: { providerId: 'groq-default' },
  });
  assert.equal(modelTest.statusCode, 200);
  assert.equal(modelTest.body.ok, true);
  const anonymousAi = await call(handleAiChat, {
    body: { messages: [{ role: 'user', content: 'hello' }] },
  });
  assert.equal(anonymousAi.statusCode, 401);
  const learnerAi = await call(handleAiChat, {
    headers: { authorization: `Bearer ${activated.body.token}` },
    body: {
      model: 'attacker-selected-model',
      messages: [{ role: 'user', content: 'hello' }],
    },
  });
  assert.equal(learnerAi.statusCode, 200);
  assert.equal(aiRequestBody.model, 'llama-3.3-70b-versatile');

  const saved = await call(handleSaveProgress, {
    headers: { authorization: `Bearer ${activated.body.token}` },
    body: {
      data: { xp: 25, streak: 3, prog: { exercise1: { done: true } } },
      client_updated_at: null,
    },
  });
  assert.equal(saved.statusCode, 200);
  const savedProgress = await getProgressRecord('GEFEN');
  assert.equal(savedProgress.data.xp, 25);
  assert.equal((await getProgressRecord('YULI')).data.xp, 7);
  const storageAfterReload = await import('../server/storage.js?restart-check');
  assert.deepEqual(await storageAfterReload.getProgressRecord('GEFEN'), savedProgress);
  const newerProgress = { ...savedProgress, updated: new Date(Date.now() + 1000).toISOString() };
  assert.equal(await compareAndSetProgressRecord('GEFEN', newerProgress, savedProgress.updated), true);
  assert.equal(await compareAndSetProgressRecord('GEFEN', savedProgress, savedProgress.updated), false);

  const firstCourse = await call(handleAdminGenerateCurriculum, {
    headers: adminHeaders,
    params: { key: 'GEFEN' },
    body: { prompt: 'A1 English for daily life and school' },
  });
  assert.equal(firstCourse.statusCode, 200);
  assert.equal(aiRequestBody.model, 'llama-3.3-70b-versatile');
  assert.match(aiRequestBody.messages[0].content, /exactly one valid JSON object/);
  assert.match(aiRequestBody.messages[0].content, /reading comprehension questions/);
  assert.match(aiRequestBody.messages[1].content, /The generated course level must be exactly A1/);
  assert.equal((await getStudentRecord('GEFEN')).curriculum.units[0].reading.questions.length, 2);
  assert.equal(firstCourse.body.archivedReport.summary.xp, 25);
  assert.equal(firstCourse.body.reportsCount, 1);
  assert.match(aiRequestBody.messages[0].content, /Address the learner respectfully/);
  assert.match(aiRequestBody.messages[1].content, /Learner: גפן; girl; address her respectfully/);
  assert.match(aiRequestBody.messages[1].content, /ריקוד, חיות, טבע/);
  const firstCourseId = (await getStudentRecord('GEFEN')).curriculum.id;
  const courseHeaders = { authorization: `Bearer ${activated.body.token}` };
  const assigned = await call(handleGetCurriculum, { headers: courseHeaders });
  assert.equal(assigned.statusCode, 200);
  assert.equal(assigned.body.courseId, firstCourseId);

  const hiddenOldProgress = await call(handleGetProgress, { headers: courseHeaders });
  assert.equal(hiddenOldProgress.body.data, null);
  aiResult = generatedCurriculum('מסלול ברמה לא נכונה', 'A2');
  const mismatchedLevel = await call(handleAdminGenerateCurriculum, {
    headers: adminHeaders,
    params: { key: 'GEFEN' },
    body: { prompt: 'Create a personalized A2 English course for the learner.' },
  });
  assert.equal(mismatchedLevel.statusCode, 502);
  assert.equal((await getStudentRecord('GEFEN')).curriculum.id, firstCourseId);
  const staleWrite = await call(handleSaveProgress, {
    headers: courseHeaders,
    body: { data: { courseId: 'default', xp: 99 }, client_updated_at: null },
  });
  assert.equal(staleWrite.statusCode, 409);

  aiResult = generatedCurriculum('מסלול בארי', 'A2');
  const barryCourse = await call(handleAdminGenerateCurriculum, {
    headers: adminHeaders,
    params: { key: 'BARRY' },
    body: { prompt: 'Create a personalized course with football, sports, animals, and nature.' },
  });
  assert.equal(barryCourse.statusCode, 200);
  assert.match(aiRequestBody.messages[1].content, /Learner: בארי; boy; address him respectfully/);
  assert.match(aiRequestBody.messages[1].content, /Current CEFR level: A2, approaching B1/);
  assert.match(aiRequestBody.messages[1].content, /The generated course level must be exactly A2/);
  assert.match(aiRequestBody.messages[1].content, /כדורגל, ספורט, חיות, טבע/);
  assert.equal((await getStudentRecord('BARRY')).curriculum.learnerGender, 'male');

  aiResult = generatedCurriculum('Yuli: English B1', 'B1');
  const yuliCourse = await call(handleAdminGenerateCurriculum, {
    headers: adminHeaders,
    params: { key: 'YULI' },
    body: { prompt: 'Create a varied English B1 course with cooking, business, architecture, and fashion topics.' },
  });
  assert.equal(yuliCourse.statusCode, 200);
  assert.match(aiRequestBody.messages[1].content, /Learner: יולי; girl; address her respectfully/);
  assert.match(aiRequestBody.messages[1].content, /Native language: Spanish\. Teach English; use Spanish for all instructions, explanations, and translations/);
  assert.match(aiRequestBody.messages[1].content, /Current CEFR level: B1 \(B1\)/);
  assert.match(aiRequestBody.messages[1].content, /The generated course level must be exactly B1/);
  assert.match(aiRequestBody.messages[1].content, /cocina, negocios, arquitectura, moda/);
  assert.match(aiRequestBody.messages[0].content, /professional English-course designer/);
  assert.match(aiRequestBody.messages[0].content, /Use Spanish for all instructions, explanations, translations, and interface-facing text; use English for examples/);
  assert.match(aiRequestBody.messages[1].content, /reading passages/);
  assert.equal((await getStudentRecord('YULI')).curriculum.level, 'B1');
  assert.equal((await getStudentRecord('YULI')).curriculum.units[0].reading.questions.length, 2);

  aiResult = generatedCurriculum('Aviv: French A2', 'A2');
  const avivCourse = await call(handleAdminGenerateCurriculum, {
    headers: adminHeaders,
    params: { key: 'AVIV' },
    body: { prompt: 'Create a French A2 course for a Hebrew-speaking learner with a Hebrew interface.' },
  });
  assert.equal(avivCourse.statusCode, 200);
  assert.match(aiRequestBody.messages[1].content, /Native language: Hebrew\. Teach French; use Hebrew for all instructions, explanations, and translations/);
  assert.match(aiRequestBody.messages[0].content, /professional French-course designer/);
  assert.match(aiRequestBody.messages[0].content, /Use Hebrew for all instructions, explanations, translations, and interface-facing text; use French for examples/);
  assert.equal((await getStudentRecord('AVIV')).curriculum.level, 'A2');

  const courseProgress = await call(handleSaveProgress, {
    headers: courseHeaders,
    body: {
      data: {
        courseId: firstCourseId,
        courseSnapshot: { id: firstCourseId, title: 'מסלול ראשון', level: 'A1', units: [{ id: `${firstCourseId}-u1`, he: 'יחידה', rules: [{ id: `${firstCourseId}-u1-r1`, title: 'כלל' }] }] },
        xp: 12,
        prog: { [`${firstCourseId}-u1.x1`]: { done: true, seen: 1, correct: 1, wrong: 0 } },
        stats: { answers: 1, correct: 1, bySkill: {} },
      },
      client_updated_at: null,
    },
  });
  assert.equal(courseProgress.statusCode, 200);

  aiResult = { title: 'מסלול לא תקין', level: 'A1', units: [] };
  const invalidCourse = await call(handleAdminGenerateCurriculum, {
    headers: adminHeaders,
    params: { key: 'GEFEN' },
    body: { prompt: 'A2 English about nature and travel' },
  });
  assert.equal(invalidCourse.statusCode, 502);
  assert.equal((await getStudentRecord('GEFEN')).curriculum.id, firstCourseId);

  aiResult = generatedCurriculum('מסלול שני');
  const secondCourse = await call(handleAdminGenerateCurriculum, {
    headers: adminHeaders,
    params: { key: 'GEFEN' },
    body: { prompt: 'A2 English about nature and travel' },
  });
  assert.equal(secondCourse.statusCode, 200);
  assert.equal(secondCourse.body.archivedReport.courseTitle, 'מסלול ראשון');
  assert.equal(secondCourse.body.archivedReport.summary.xp, 12);
  const secondCourseId = (await getStudentRecord('GEFEN')).curriculum.id;
  assert.notEqual(secondCourseId, firstCourseId);
  const reports = await call(handleAdminCurriculumReports, {
    headers: adminHeaders,
    params: { key: 'GEFEN' },
  });
  assert.equal(reports.body.reports.length, 2);

  const secondCourseSave = await call(handleSaveProgress, {
    headers: courseHeaders,
    body: {
      data: {
        courseId: secondCourseId,
        xp: 5,
        streak: 2,
        stats: { answers: 2, correct: 1, bySkill: { grammar: { a: 2, c: 1 } } },
        words: { ready: { box: 4, seen: 1 } },
        prog: { [`${secondCourseId}-u1.x1`]: { done: true, seen: 1, correct: 1, wrong: 0 } },
      },
      client_updated_at: null,
    },
  });
  assert.equal(secondCourseSave.statusCode, 200);

  const resetCode = await call(handleAdminResetCode, {
    headers: adminHeaders,
    params: { key: 'GEFEN' },
  });
  assert.equal(resetCode.statusCode, 200);
  assert.equal(resetCode.body.purpose, 'reset');
  assert.ok(Date.parse(resetCode.body.expires_at) > Date.now());

  const reactivated = await call(handleActivateStudent, {
    body: { username: 'גפן', code: resetCode.body.code, password: 'gefen-new-password' },
  });
  assert.equal(reactivated.statusCode, 200);
  assert.equal(await resolveCaller(`Bearer ${activated.body.token}`), null);

  const login = await call(handleLogin, {
    body: { username: 'גפן', password: 'gefen-new-password' },
  });
  assert.equal(login.statusCode, 200);

  const impersonation = await call(handleAdminImpersonateStudent, {
    headers: adminHeaders,
    params: { key: 'GEFEN' },
  });
  assert.equal(impersonation.statusCode, 200);
  assert.equal(impersonation.body.user.impersonatedByAdmin, true);
  const impersonatedMe = await call(handleMe, {
    headers: { authorization: `Bearer ${impersonation.body.token}` },
  });
  assert.equal(impersonatedMe.statusCode, 200);
  assert.equal(impersonatedMe.body.user.impersonatedByAdmin, true);
  assert.equal((await resolveCaller(`Bearer ${impersonation.body.token}`)).id, 'GEFEN');

  const previewImpersonation = await call(handleAdminImpersonateStudent, {
    headers: adminHeaders,
    params: { key: 'MIA' },
  });
  assert.equal(previewImpersonation.statusCode, 200);
  assert.equal(previewImpersonation.body.user.activated, false);
  assert.equal((await resolveCaller(`Bearer ${previewImpersonation.body.token}`)).id, 'MIA');
  assert.equal((await getStudentRecord('MIA')).activated, false);

  const loaded = await call(handleGetProgress, {
    headers: { authorization: `Bearer ${login.body.token}` },
  });
  assert.equal(loaded.statusCode, 200);
  assert.equal(loaded.body.data.xp, 5);
  assert.equal(loaded.body.storage, 'local');

  const secondCode = await call(handleAdminResetCode, {
    headers: adminHeaders,
    params: { key: 'BARRY' },
  });
  const secondStudent = await call(handleActivateStudent, {
    body: { username: 'בארי', code: secondCode.body.code, password: 'barry-test-password' },
  });
  assert.equal(secondStudent.body.user.gender, 'male');
  assert.equal(secondStudent.body.user.level, 'A2');
  assert.equal(secondStudent.body.user.targetLevel, 'B1');
  const secondProgress = await call(handleGetProgress, {
    headers: { authorization: `Bearer ${secondStudent.body.token}` },
  });
  assert.equal(secondProgress.statusCode, 200);
  assert.equal(secondProgress.body.data, null);

  const dashboard = await call(handleAdminStudents, { headers: adminHeaders });
  assert.equal(dashboard.statusCode, 200);
  const barryProfile = dashboard.body.students.find((student) => student.key === 'BARRY');
  assert.equal(barryProfile.level, 'A2');
  assert.equal(barryProfile.targetLevel, 'B1');
  assert.equal(barryProfile.gender, 'male');
  assert.deepEqual(barryProfile.interests, ['כדורגל', 'ספורט', 'חיות', 'טבע', 'מדע', 'עובדות מעניינות', 'העולם']);
  assert.match(barryProfile.profilePrompt, /מתקרב ל-B1/);
  const gefenDashboard = dashboard.body.students.find((student) => student.key === 'GEFEN');
  assert.equal(gefenDashboard.xp, 5);
  assert.equal(gefenDashboard.streak, 2);
  assert.equal(gefenDashboard.accuracy, 50);
  assert.equal(gefenDashboard.masteredWords, 1);
  assert.equal(gefenDashboard.completedExercises, 1);
  assert.ok(gefenDashboard.totalExercises > gefenDashboard.completedExercises);
  assert.equal(gefenDashboard.unitProgress.length, 4);
  assert.equal(gefenDashboard.skills.find((skill) => skill.key === 'grammar').accuracy, 50);
  const miaDashboard = dashboard.body.students.find((student) => student.key === 'MIA');
  assert.equal(Boolean(miaDashboard.missing), false);
  assert.equal(miaDashboard.activated, false);

  // Test staging a next-level module and unlocking via 80/100 exam score vs. admin approval
  aiResult = generatedCurriculum('גפן: מודול הבא A1+', 'A1+');
  const stagedNext = await call(handleAdminGenerateCurriculum, {
    headers: adminHeaders,
    params: { key: 'GEFEN' },
    body: { prompt: 'Prepare next module at A1+ for Gefen', mode: 'next', level: 'A1+' },
  });
  assert.equal(stagedNext.statusCode, 200);
  assert.equal(stagedNext.body.mode, 'next');
  assert.equal(stagedNext.body.pendingNextCurriculum.level, 'A1+');
  assert.equal((await getStudentRecord('GEFEN')).curriculum.id, secondCourseId);
  assert.ok((await getStudentRecord('GEFEN')).pendingNextCurriculum?.id);

  // Exam score < 80 should not unlock next module
  const gefenHeaders = { authorization: `Bearer ${login.body.token}` };
  const exam75Save = await call(handleSaveProgress, {
    headers: gefenHeaders,
    body: {
      data: {
        courseId: secondCourseId,
        xp: 20,
        exam: { best: 75, last: { score: 75 } },
      },
      client_updated_at: null,
    },
  });
  assert.equal(exam75Save.statusCode, 200);
  assert.equal(Boolean(exam75Save.body.nextModuleUnlocked), false);
  assert.equal((await getStudentRecord('GEFEN')).curriculum.id, secondCourseId);

  // Exam score >= 80 should automatically unlock the staged next module
  const exam80Save = await call(handleSaveProgress, {
    headers: gefenHeaders,
    body: {
      data: {
        courseId: secondCourseId,
        xp: 35,
        exam: { best: 80, last: { score: 80 } },
      },
      client_updated_at: new Date(Date.now() + 2000).toISOString(),
    },
  });
  assert.equal(exam80Save.statusCode, 200);
  assert.equal(exam80Save.body.nextModuleUnlocked, true);
  assert.equal(exam80Save.body.level, 'A1+');
  assert.equal((await getStudentRecord('GEFEN')).level, 'A1+');
  assert.equal((await getStudentRecord('GEFEN')).pendingNextCurriculum, null);

  // Test admin approval of a staged next module (for Yuli B1 -> B1+)
  aiResult = generatedCurriculum('Yuli: Business & Architecture B1+', 'B1+');
  const yuliStaged = await call(handleAdminGenerateCurriculum, {
    headers: adminHeaders,
    params: { key: 'YULI' },
    body: { prompt: 'Next module B1+ for Yuli', mode: 'next', level: 'B1+' },
  });
  assert.equal(yuliStaged.statusCode, 200);
  assert.equal(yuliStaged.body.pendingNextCurriculum.level, 'B1+');
  const yuliApproved = await call(handleAdminApproveNextCurriculum, {
    headers: adminHeaders,
    params: { key: 'YULI' },
  });
  assert.equal(yuliApproved.statusCode, 200);
  assert.equal(yuliApproved.body.level, 'B1+');
  assert.equal((await getStudentRecord('YULI')).level, 'B1+');
  assert.equal((await getStudentRecord('YULI')).pendingNextCurriculum, null);

  // Test adaptive learning booster endpoint & learner telemetry
  const adaptiveCourseId = (await getStudentRecord('GEFEN')).curriculum.id;
  await call(handleSaveProgress, {
    headers: gefenHeaders,
    body: {
      data: {
        courseId: adaptiveCourseId,
        xp: 50,
        rules: { 'be-positive': { seen: 4, ok: 1, bad: 3 } },
        words: { studio: { box: 1, seen: 3, wrong: 2, lastResult: false } },
        adaptive: {
          mistakeLog: [{ q: 'I ___ a dancer.', expected: 'am', why: 'With I use am.' }],
          discoveredInterests: ['music', 'painting'],
        },
      },
      client_updated_at: new Date(Date.now() + 5000).toISOString(),
    },
  });

  aiResult = {
    title: 'בוסטר חיזוק לפועל Be',
    coachInsight: 'שמתי לב שכדאי לחזק את am / is / are עם דוגמאות מעולם המוזיקה והציור.',
    focusRule: 'be-positive',
    words: [
      { en: 'melody', he: 'מנגינה', pron: 'MEL-uh-dee', ex: 'This melody is beautiful.', exHe: 'המנגינה הזו יפה.' },
      { en: 'canvas', he: 'בד ציור', pron: 'KAN-vus', ex: 'The canvas is ready.', exHe: 'בד הציור מוכן.' },
    ],
    exercises: [
      { t: 'mcq', q: 'I ___ ready for the music lesson.', opts: ['am', 'is', 'are'], ans: 'am', why: 'עם I משתמשים ב-am.', hint: 'I -> am' },
      { t: 'type', q: 'Translate: המנגינה יפה (The melody is beautiful)', ans: ['The melody is beautiful'], why: 'The melody = it -> is.', hint: 'The melody is...' },
      { t: 'scr', q: 'Arrange: בד הציור מוכן', sentence: 'The canvas is ready.', ans: ['The canvas is ready.'], why: 'The canvas + is + ready.', hint: 'Start with The' },
      { t: 'gap', q: 'Complete with is:', sentence: 'My friend ___ a great painter.', ans: ['is'], why: 'My friend = she/he -> is.', hint: 'is' },
    ],
  };
  const boosterRes = await call(handleAdaptiveBooster, {
    headers: gefenHeaders,
    body: { focusTopic: 'music and painting' },
  });
  assert.equal(boosterRes.statusCode, 200);
  assert.equal(boosterRes.body.booster.title, 'בוסטר חיזוק לפועל Be');
  assert.equal(boosterRes.body.booster.exercises.length, 4);
  assert.equal(boosterRes.body.booster.words.length, 2);
  assert.match(aiRequestBody.messages[1].content, /Words to review and weave into examples\/questions:.*studio/);
  assert.match(aiRequestBody.messages[1].content, /music, painting/);

  const adminStudentsWithAdaptive = await call(handleAdminStudents, { headers: adminHeaders });
  const gefenAdminSummary = adminStudentsWithAdaptive.body.students.find((s) => s.key === 'GEFEN');
  assert.ok(gefenAdminSummary.adaptiveProfile);
  assert.deepEqual(gefenAdminSummary.adaptiveProfile.weakWords.map((w) => w.en), ['studio']);
  assert.deepEqual(gefenAdminSummary.adaptiveProfile.discoveredInterests, ['music', 'painting']);

  // Test default-course progress telemetry via courseSnapshot in Admin Dashboard (for SHAKED)
  // SHAKED has a one-time password reset to shaked2026 + WhatsApp delivery to 972559811008
  const shakedWrongLogin = await call(handleLogin, {
    body: { username: 'שקד', password: 'shaked-first-password' },
  });
  assert.equal(shakedWrongLogin.statusCode, 401);
  const shakedLogin = await call(handleLogin, {
    body: { username: 'שקד', password: 'shaked2026' },
  });
  assert.equal(shakedLogin.statusCode, 200);
  const shakedHeaders = { authorization: `Bearer ${shakedLogin.body.token}` };
  const todayStr = new Date().toISOString().slice(0, 10);
  const shakedSave = await call(handleSaveProgress, {
    headers: shakedHeaders,
    body: {
      data: {
        courseId: 'default',
        xp: 45,
        streak: 3,
        daily: { date: todayStr, xp: 20, answers: 6, chats: 1 },
        chat: { sessions: 2 },
        courseSnapshot: {
          id: 'default',
          title: 'מסלול בסיסי',
          level: 'A1',
          totalExercises: 8,
          units: [
            { id: 'u1', he: 'יחידה 1', exerciseCount: 2 },
            { id: 'u2', he: 'יחידה 2', exerciseCount: 2 },
            { id: 'u3', he: 'יחידה 3', exerciseCount: 2 },
            { id: 'u4', he: 'יחידה 4', exerciseCount: 2 },
          ],
        },
        prog: {
          'u1.x1': { done: true, seen: 1, correct: 1, wrong: 0 },
          'u1.x2': { done: true, seen: 1, correct: 1, wrong: 0 },
          'u2.x1': { done: true, seen: 1, correct: 1, wrong: 0 },
          'u2.x2': { done: true, seen: 1, correct: 1, wrong: 0 },
        },
        stats: { answers: 4, correct: 4, bySkill: { grammar: { a: 4, c: 4 } } },
      },
      client_updated_at: null,
    },
  });
  assert.equal(shakedSave.statusCode, 200);

  const dashboardWithDefaultCourse = await call(handleAdminStudents, { headers: adminHeaders });
  const shakedAdmin = dashboardWithDefaultCourse.body.students.find((s) => s.key === 'SHAKED');
  assert.equal(shakedAdmin.overallPercent, 50);
  assert.equal(shakedAdmin.completedUnits, 2);
  assert.equal(shakedAdmin.totalUnits, 4);
  assert.equal(shakedAdmin.totalExercises, 8);
  assert.equal(shakedAdmin.activeToday, true);
  assert.equal(shakedAdmin.dailyXp, 20);
  assert.equal(shakedAdmin.chatSessions, 2);
  assert.equal(shakedAdmin.moduleStage, 1);

  // Test student advancing to built-in Continuation Module (Stage 2)
  const shakedAdvance = await call(handleAdvanceModuleStage, {
    headers: shakedHeaders,
    body: { stage: 2 },
  });
  assert.equal(shakedAdvance.statusCode, 200);
  assert.equal(shakedAdvance.body.moduleStage, 2);
  assert.equal(shakedAdvance.body.courseId, 'stage-2');
  assert.equal(shakedAdvance.body.level, 'A1+');
  assert.ok(shakedAdvance.body.archivedReport);

  const shakedCurriculum = await call(handleGetCurriculum, { headers: shakedHeaders });
  assert.equal(shakedCurriculum.body.moduleStage, 2);
  assert.equal(shakedCurriculum.body.courseId, 'stage-2');

  // Test admin advancing a student to Stage 3
  const shakedAdminAdvance = await call(handleAdminAdvanceModuleStage, {
    headers: adminHeaders,
    params: { key: 'SHAKED' },
    body: { stage: 3 },
  });
  assert.equal(shakedAdminAdvance.statusCode, 200);
  assert.equal(shakedAdminAdvance.body.moduleStage, 3);
  assert.equal(shakedAdminAdvance.body.courseId, 'stage-3');

  // --- WhatsApp Daily 18:00 Israel Schedule & All-Parents Delivery Tests ---
  // 1. Phone normalization edge cases (Israeli 05x, +972 05x typo, 00972, 9-digit 5x)
  assert.equal(normalizeWhatsAppPhone('050-123-4567'), '972501234567');
  assert.equal(normalizeWhatsAppPhone('+972 052-765-4321'), '972527654321');
  assert.equal(normalizeWhatsAppPhone('00972541112222'), '972541112222');
  assert.equal(normalizeWhatsAppPhone('501234567'), '972501234567');
  assert.equal(normalizeWhatsAppPhone(''), '');

  // 2. Strict 18:00 Israel time gate (Winter UTC+2: 18:00 IST = 16:00 UTC; Summer UTC+3: 18:00 IDT = 15:00 UTC)
  const winter1759 = Date.parse('2026-12-02T15:59:00Z'); // 17:59 IST
  const winter1800 = Date.parse('2026-12-02T16:00:00Z'); // 18:00 IST
  const winter1830 = Date.parse('2026-12-02T16:30:00Z'); // 18:30 IST
  const nextDay1759 = Date.parse('2026-12-03T15:59:00Z'); // 17:59 IST next day
  const nextDay1800 = Date.parse('2026-12-03T16:00:00Z'); // 18:00 IST next day
  const summer1759 = Date.parse('2026-07-15T14:59:00Z'); // 17:59 IDT
  const summer1800 = Date.parse('2026-07-15T15:00:00Z'); // 18:00 IDT

  const gefenSampleCfg = {
    reportFrequency: 'daily',
    parentPhones: ['050-1111111', '+972 052-2222222', ''],
    parentNames: ['אמא', 'אבא', ''],
  };
  assert.equal(resolveConfiguredParents(gefenSampleCfg).length, 2);
  assert.equal(isReportDue(gefenSampleCfg, null, winter1759), false, 'Must NOT send before 18:00 IST');
  assert.equal(isReportDue(gefenSampleCfg, null, winter1800), true, 'Must send at 18:00 IST');
  assert.equal(isReportDue(gefenSampleCfg, null, summer1759), false, 'Must NOT send before 18:00 IDT (summer)');
  assert.equal(isReportDue(gefenSampleCfg, null, summer1800), true, 'Must send at 18:00 IDT (summer)');

  // Even if sent yesterday at 18:25, today at 18:00 (23h35m later) it MUST still fire on time without 24h drift!
  const sentYesterdayLate = {
    ...gefenSampleCfg,
    lastScheduledReportDate: '2026-12-01',
    lastReportSentAt: '2026-12-01T16:25:00Z',
  };
  assert.equal(isReportDue(sentYesterdayLate, null, winter1759), false);
  assert.equal(isReportDue(sentYesterdayLate, null, winter1800), true, 'Must fire at 18:00 sharp without 24h drift');

  // Once sent today (2026-12-02), must NOT fire again today at 18:30 or tomorrow at 17:59, and MUST fire tomorrow at 18:00!
  const sentTodayCfg = {
    ...gefenSampleCfg,
    lastScheduledReportDate: '2026-12-02',
    lastReportSentAt: '2026-12-02T16:00:30Z',
  };
  assert.equal(isReportDue(sentTodayCfg, null, winter1830), false, 'Must send at most ONCE per day');
  assert.equal(isReportDue(sentTodayCfg, null, nextDay1759), false, 'Must wait for 18:00 tomorrow');
  assert.equal(isReportDue(sentTodayCfg, null, nextDay1800), true, 'Must fire again tomorrow at 18:00');

  // 3. Save parents for GEFEN (2 parents) and BARRY (1 parent) via admin API
  const waSaveRes = await call(handleAdminSaveWhatsAppReports, {
    headers: adminHeaders,
    body: {
      teacherPhone: '050-9999999',
      students: {
        GEFEN: {
          reportFrequency: 'daily',
          parentPhones: ['050-1111111', '+972 052-2222222', ''],
          parentNames: ['דנה', 'יוסי', ''],
        },
        BARRY: {
          reportFrequency: 'daily',
          parentPhones: ['054-3333333', '', ''],
          parentNames: ['מיכל', '', ''],
        },
      },
    },
  });
  assert.equal(waSaveRes.statusCode, 200);

  // 4. Manual send for GEFEN must NOT block GEFEN's scheduled 18:00 daily report!
  const autoHeaders = { authorization: `Bearer ${process.env.WHATSAPP_AUTOSEND_SECRET}` };
  const manualAck = await call(handleAutomationReportSent, {
    headers: autoHeaders,
    body: { key: 'GEFEN', delivered: 1, manualId: 'manual-test-1' },
  });
  assert.equal(manualAck.statusCode, 200);
  assert.equal(manualAck.body.manual, true);

  // At 17:59 IST: NO students should be due
  const savedWaCfgBefore = await getAppSetting('whatsapp_parent_reports');
  const allStudentsList = await getAllStudents();
  const before18 = await collectDueParentReports(structuredClone(savedWaCfgBefore), allStudentsList, winter1759, { dryRun: true });
  assert.equal(before18.reports.length, 0, 'No scheduled reports before 18:00 IST');

  // At 18:00 IST: GEFEN (2 parents), BARRY (1 parent), AND pre-seeded MIA_SHIRAN (Shiran) MUST be due!
  const at18 = await collectDueParentReports(structuredClone(savedWaCfgBefore), allStudentsList, winter1800, { dryRun: true });
  assert.equal(at18.reports.length, 3, 'GEFEN, BARRY, and pre-seeded MIA_SHIRAN must be due at 18:00 IST');
  const gefenDue = at18.reports.find((r) => r.key === 'GEFEN');
  const barryDue = at18.reports.find((r) => r.key === 'BARRY');
  const miaShiranDue = at18.reports.find((r) => r.key === 'MIA_SHIRAN');
  assert.deepEqual(gefenDue.parentPhones, ['972501111111', '972522222222']);
  assert.deepEqual(gefenDue.parentNames, ['דנה', 'יוסי']);
  assert.deepEqual(barryDue.parentPhones, ['972543333333']);
  assert.deepEqual(barryDue.parentNames, ['מיכל']);
  assert.deepEqual(miaShiranDue.parentPhones, ['972542229091']);
  assert.deepEqual(miaShiranDue.parentNames, ['שירן']);

  // 5. Partial failure retry: Parent 1 of GEFEN succeeds, Parent 2 fails -> next poll sends ONLY to Parent 2 (no duplicate to Parent 1!)
  const partialAck = await call(handleAutomationReportSent, {
    headers: autoHeaders,
    body: {
      key: 'GEFEN',
      reportDate: '2026-12-02',
      delivered: 1,
      deliveredPhones: ['972501111111'],
      failedPhones: [{ phone: '972522222222', error: 'timeout', permanent: false }],
    },
  });
  assert.equal(partialAck.statusCode, 200);
  assert.equal(partialAck.body.completedToday, false);
  assert.equal(partialAck.body.remainingCount, 1);

  const savedWaCfgPartial = await getAppSetting('whatsapp_parent_reports');
  const retryAt1805 = await collectDueParentReports(structuredClone(savedWaCfgPartial), allStudentsList, Date.parse('2026-12-02T16:05:00Z'), { dryRun: true });
  const gefenRetry = retryAt1805.reports.find((r) => r.key === 'GEFEN');
  assert.deepEqual(gefenRetry.parentPhones, ['972522222222'], 'Retry must ONLY send to the missed parent');
  assert.deepEqual(gefenRetry.parentNames, ['יוסי']);

  // Second parent succeeds -> GEFEN is now marked completed for 2026-12-02!
  const finalAck = await call(handleAutomationReportSent, {
    headers: autoHeaders,
    body: {
      key: 'GEFEN',
      reportDate: '2026-12-02',
      delivered: 1,
      deliveredPhones: ['972522222222'],
      failedPhones: [],
    },
  });
  assert.equal(finalAck.statusCode, 200);
  assert.equal(finalAck.body.completedToday, true);
  assert.equal(finalAck.body.sentCount, 2);

  // Legacy bot compatibility for BARRY (sends only { key, delivered: 1 } without deliveredPhones)
  const legacyAck = await call(handleAutomationReportSent, {
    headers: autoHeaders,
    body: { key: 'BARRY', reportDate: '2026-12-02', delivered: 1 },
  });
  assert.equal(legacyAck.statusCode, 200);
  assert.equal(legacyAck.body.completedToday, true);

  // After GEFEN and BARRY completed, neither is due at 18:30 today (only un-sent MIA_SHIRAN remains), and all 3 are due tomorrow at 18:00!
  const savedWaCfgDone = await getAppSetting('whatsapp_parent_reports');
  const afterDoneToday = await collectDueParentReports(structuredClone(savedWaCfgDone), allStudentsList, winter1830, { dryRun: true });
  assert.deepEqual(afterDoneToday.reports.map((r) => r.key), ['MIA_SHIRAN'], 'No duplicate sends on same day for GEFEN/BARRY');
  const tomorrowAt18 = await collectDueParentReports(structuredClone(savedWaCfgDone), allStudentsList, nextDay1800, { dryRun: true });
  assert.equal(tomorrowAt18.reports.length, 3, 'GEFEN, BARRY, and MIA_SHIRAN due again tomorrow at 18:00 IST');

  // Verify admin GET WhatsApp reports exposes schedule status cleanly
  const adminWaRes = await call(handleAdminGetWhatsAppReports, { headers: adminHeaders });
  assert.equal(adminWaRes.statusCode, 200);
  assert.equal(adminWaRes.body.schedule.sendHour, 18);
  assert.equal(adminWaRes.body.schedule.timezone, 'Asia/Jerusalem');
  const gefenAdminWa = adminWaRes.body.students.find((s) => s.key === 'GEFEN');
  assert.equal(gefenAdminWa.scheduleStatus.configuredParentsCount, 2);
  const shakedAdminWa = adminWaRes.body.students.find((s) => s.key === 'SHAKED');
  assert.equal(shakedAdminWa.reportDue, false, 'Students without parent phones must never show reportDue=true');

  // Verify schedule status label before 18:00 shows "היום בשעה 18:00"
  const statusBefore18 = computeReportScheduleStatus(gefenSampleCfg, null, winter1759);
  assert.equal(statusBefore18.scheduledForToday, true);
  assert.equal(statusBefore18.dueNow, false);
  assert.equal(statusBefore18.nextSendLabel, 'היום בשעה 18:00');

  // 6. Test one-time automatic migration (daily18AllParentsV1) for legacy DB records stuck on 'weekly'
  await setAppSetting('whatsapp_parent_reports', {
    teacherPhone: '972509999999',
    students: {
      GEFEN: { parentPhones: ['972501111111', '972522222222', ''], parentNames: ['דנה', 'יוסי', ''], reportFrequency: 'weekly' },
      SHAKED: { parentPhones: ['972544444444', '', ''], parentNames: ['רונית', '', ''], reportFrequency: 'every_3_days' },
      MIA: { parentPhones: ['', '', ''], parentNames: ['', '', ''], reportFrequency: 'weekly' },
    },
    botBridge: { connected: true, phone: '972509999999', lastSeenAt: new Date().toISOString() },
  });
  await setAppSetting('whatsapp_bot_bridge', null);

  const migratedAdminRes = await call(handleAdminGetWhatsAppReports, { headers: adminHeaders });
  assert.equal(migratedAdminRes.statusCode, 200);
  assert.equal(migratedAdminRes.body.students.find((s) => s.key === 'GEFEN').reportFrequency, 'daily', 'Legacy GEFEN must auto-migrate to daily');
  assert.equal(migratedAdminRes.body.students.find((s) => s.key === 'SHAKED').reportFrequency, 'daily', 'Legacy SHAKED with parents must auto-migrate to daily');
  assert.equal(migratedAdminRes.body.autosend.botBridge.connected, true, 'Legacy botBridge must carry over');

  // Subsequent changes from Admin OR Student Settings must persist and NEVER be overwritten by the one-time migration
  const shakedFreqChange = await call(handleAdminSaveWhatsAppReports, {
    headers: adminHeaders,
    body: { students: { SHAKED: { reportFrequency: 'every_3_days' } } },
  });
  assert.equal(shakedFreqChange.statusCode, 200);

  const gefenSettingsFreqChange = await call(handleStudentSaveParentPhones, {
    headers: gefenHeaders,
    body: {
      parentPhones: ['050-1111111', '052-2222222', ''],
      parentNames: ['דנה', 'יוסי', ''],
      reportFrequency: 'every_2_days',
    },
  });
  assert.equal(gefenSettingsFreqChange.statusCode, 200);
  assert.equal(gefenSettingsFreqChange.body.reportFrequency, 'every_2_days');

  // Bot status & command heartbeats write ONLY to whatsapp_bot_bridge and never clobber student settings
  const botStatusRes = await call(handleAutomationBotStatus, {
    headers: autoHeaders,
    body: { status: 'connected', phone: '972509999999' },
  });
  assert.equal(botStatusRes.statusCode, 200);
  const botCmdRes = await call(handleAutomationBotCommand, { headers: autoHeaders });
  assert.equal(botCmdRes.statusCode, 200);
  assert.equal(botCmdRes.body.connected, true);

  const afterCustomChanges = await call(handleAdminGetWhatsAppReports, { headers: adminHeaders });
  assert.equal(afterCustomChanges.body.students.find((s) => s.key === 'SHAKED').reportFrequency, 'every_3_days', 'Admin frequency change must persist');
  assert.equal(afterCustomChanges.body.students.find((s) => s.key === 'GEFEN').reportFrequency, 'every_2_days', 'Settings frequency change must persist');

  // --- MIA_SHIRAN ("מיה ש.") ready password + Shiran (0542229091) daily 18:00 + first-message credentials ---
  const miaWrongLogin = await call(handleLogin, { body: { username: 'מיה ש.', password: 'wrongpassword' } });
  assert.equal(miaWrongLogin.statusCode, 401, 'Pre-seeded MIA_SHIRAN must reject wrong password');

  const miaReadyLogin = await call(handleLogin, { body: { username: 'מיה ש.', password: 'maya2026' } });
  assert.equal(miaReadyLogin.statusCode, 200, 'Pre-seeded MIA_SHIRAN must log in immediately with maya2026');
  assert.equal(miaReadyLogin.body.user.id, 'MIA_SHIRAN');
  assert.equal(miaReadyLogin.body.user.username, 'מיה ש.');

  const miaWaEntry = afterCustomChanges.body.students.find((s) => s.key === 'MIA_SHIRAN');
  assert.ok(miaWaEntry, 'MIA_SHIRAN must appear in WhatsApp reports');
  assert.equal(miaWaEntry.parentPhones[0], '972542229091');
  assert.equal(miaWaEntry.parentNames[0], 'שירן');
  assert.equal(miaWaEntry.reportFrequency, 'daily');
  assert.equal(miaWaEntry.welcomeNoticePending, true);
  assert.ok(miaWaEntry.reportText.includes('מיה ש.'), 'First WhatsApp message to Shiran must include username מיה ש.');
  assert.ok(miaWaEntry.reportText.includes('maya2026'), 'First WhatsApp message to Shiran must include ready password');
  assert.ok(miaWaEntry.reportText.includes('https://lamdaa.org'), 'First WhatsApp message to Shiran must include app URL');

  const miaCfgBeforeSend = await getAppSetting('whatsapp_parent_reports');
  const miaDueFirst = await collectDueParentReports(miaCfgBeforeSend, await getAllStudents(), winter1800, { dryRun: true });
  const miaReportFirst = miaDueFirst.reports.find((r) => r.key === 'MIA_SHIRAN');
  assert.ok(miaReportFirst, 'MIA_SHIRAN must be due at 18:00 Israel time');
  assert.deepEqual(miaReportFirst.parentPhones, ['972542229091']);
  assert.ok(miaReportFirst.text.includes('maya2026'), 'First scheduled report must include welcome password');

  // After Shiran receives the first WhatsApp report, welcome credentials are cleared
  const miaDeliveredRes = await call(handleAutomationReportSent, {
    headers: autoHeaders,
    body: {
      key: 'MIA_SHIRAN',
      reportDate: '2026-01-15',
      delivered: 1,
      deliveredPhones: ['972542229091'],
      failedPhones: [],
    },
  });
  assert.equal(miaDeliveredRes.statusCode, 200);
  assert.equal(miaDeliveredRes.body.completedToday, true);

  const afterWelcomeSent = await call(handleAdminGetWhatsAppReports, { headers: adminHeaders });
  const miaWaAfter = afterWelcomeSent.body.students.find((s) => s.key === 'MIA_SHIRAN');
  assert.equal(miaWaAfter.welcomeNoticePending, false, 'welcomeNoticePending must clear after first delivery');
  assert.ok(!miaWaAfter.reportText.includes('maya2026'), 'Subsequent reports must NOT repeat the password');

  // --- Multi-provider AI Pool failover (Z.AI Worker -> Groq Worker) + Admin Pedagogical Optimization ---
  const savePoolRes = await call(handleAdminSaveAiModels, {
    headers: adminHeaders,
    body: {
      activeProviderId: 'zai-worker-1',
      providers: [
        {
          id: 'zai-worker-1',
          name: 'Cloudflare Worker (Z.AI)',
          kind: 'worker',
          apiUrl: 'https://lamda-zai.test.workers.dev/chat',
          model: 'glm-4.7-flash',
          isFree: true,
        },
        {
          id: 'groq-worker-2',
          name: 'Cloudflare Worker (Groq)',
          kind: 'worker',
          apiUrl: 'https://lamda-groq.test.workers.dev/chat',
          model: 'llama-3.3-70b-versatile',
          isFree: true,
        },
      ],
    },
  });
  assert.equal(savePoolRes.statusCode, 200);
  assert.equal(savePoolRes.body.providers.length, 2);
  assert.ok(Array.isArray(savePoolRes.body.freeTierTemplates) && savePoolRes.body.freeTierTemplates.length >= 5);

  resetAiProviderHealth();
  const attemptedUrls = [];
  let capturedOptimizeSystemPrompt = '';
  globalThis.fetch = async (url, init) => {
    attemptedUrls.push(String(url));
    if (String(url).includes('lamda-zai.test.workers.dev')) {
      return new Response('rate limited', { status: 429, headers: { 'Content-Type': 'text/plain' } });
    }
    const parsedBody = JSON.parse(String(init?.body || '{}'));
    if (parsedBody?.messages?.[0]?.role === 'system') {
      capturedOptimizeSystemPrompt = parsedBody.messages[0].content;
    }
    if (String(url).includes('lamda-groq.test.workers.dev')) {
      return new Response(JSON.stringify({
        choices: [{
          message: {
            role: 'assistant',
            content: JSON.stringify({
              title: 'חיזוק עבר ו-s שיוך',
              insight: 'ניתחנו את התשובות שלך ובנינו אימון ממוקד.',
              focusTip: 'אחרי didn’t הפועל חוזר למקור.',
              words: [{ en: 'yesterday', he: 'אתמול', ex: 'Yesterday Maya went home.', exHe: 'אתמול מיה הלכה הביתה.' }],
              exercises: [
                { type: 'mcq', skill: 'grammar', rule: 'core-past-tense', q: 'בחרו עבר נכון:', opts: ['went', 'goed', 'go'], ans: 'went', why: 'go -> went', hint: 'יוצא דופן' },
                { type: 'gap', skill: 'grammar', rule: 'core-possessive-s', q: 'השלימו שיוך:', sentence: "This is ___ bag.", ans: ["Maya's"], why: "בעלים + 's", hint: "Maya + 's" },
                { type: 'scr', skill: 'grammar', rule: 'core-connectors-articles', q: 'סדרו משפט:', sentence: 'I want to drink a glass of water.', ans: ['I want to drink a glass of water.'], why: 'to + of', hint: 'I want to...' },
              ],
            }),
          },
        }],
      }), { status: 200, headers: { 'Content-Type': 'application/json' } });
    }
    return new Response('unexpected', { status: 500 });
  };

  const failoverRes = await executeAiCompletion([{ role: 'user', content: 'Say hello' }], { max_tokens: 3000 });
  assert.equal(failoverRes._provider.id, 'groq-worker-2', 'AI pool must fail over from 1st configured provider to 2nd configured provider');
  assert.ok(attemptedUrls.some((u) => u.includes('lamda-zai.test.workers.dev')));
  assert.ok(attemptedUrls.some((u) => u.includes('lamda-groq.test.workers.dev')));

  const optRes = await call(handleAdminOptimizeStudent, {
    headers: adminHeaders,
    params: { key: 'MIA_SHIRAN' },
    body: {},
  });
  assert.equal(optRes.statusCode, 200, 'Admin pedagogical optimization must succeed via AI pool');
  assert.equal(optRes.body.ok, true);
  assert.equal(optRes.body.provider.id, 'groq-worker-2');
  assert.ok(capturedOptimizeSystemPrompt.includes('MANDATORY CORE ENGLISH FOUNDATIONS'), 'Pedagogical optimization must enforce Core English Foundations');
  const miaProgressAfterOpt = await getProgressRecord('MIA_SHIRAN');
  assert.equal(miaProgressAfterOpt?.data?.adaptive?.lastBooster?.title, 'חיזוק עבר ו-s שיוך', 'Optimized booster must persist to student progress');

  // --- Floating In-Page WhatsApp Chat to Aviv (direct delivery without external wa.me) ---
  const contactRes = await call(handleContactWhatsAppMessage, {
    headers: { ...gefenHeaders },
    body: {
      message: 'היי אביב, אפשר עזרה עם תרגיל בעבר?',
      phone: '050-7654321',
      page: '#/home',
    },
  });
  assert.equal(contactRes.statusCode, 200, 'In-app WhatsApp message to Aviv must succeed');
  assert.equal(contactRes.body.ok, true);
  assert.ok(contactRes.body.id);
  assert.equal(contactRes.body.status, 'queued');

  const botCmdWithContact = await call(handleAutomationBotCommand, { headers: autoHeaders });
  assert.equal(botCmdWithContact.statusCode, 200);
  const queuedMsg = (botCmdWithContact.body.contactQueue || []).find((m) => m.id === contactRes.body.id);
  assert.ok(queuedMsg, 'Local bot must receive queued in-app WhatsApp message via bot-command');
  assert.ok(queuedMsg.text.includes('גפן') && queuedMsg.text.includes('היי אביב, אפשר עזרה עם תרגיל בעבר?'));

  const contactSentAck = await call(handleAutomationContactSent, {
    headers: autoHeaders,
    body: { id: contactRes.body.id, delivered: true },
  });
  assert.equal(contactSentAck.statusCode, 200);
  assert.equal(contactSentAck.body.delivered, true);

  const statusAfterBot = await call(handleContactWhatsAppStatus, { params: { id: contactRes.body.id } });
  assert.equal(statusAfterBot.statusCode, 200);
  assert.equal(statusAfterBot.body.status, 'delivered', 'Message status must upgrade to delivered after bot sends');

  const botCmdAfterAck = await call(handleAutomationBotCommand, { headers: autoHeaders });
  assert.ok(!(botCmdAfterAck.body.contactQueue || []).some((m) => m.id === contactRes.body.id), 'Delivered message must be removed from contactQueue');

  const adminWaWithInbox = await call(handleAdminGetWhatsAppReports, { headers: adminHeaders });
  assert.ok((adminWaWithInbox.body.contactInbox || []).some((m) => m.id === contactRes.body.id && m.status === 'delivered'), 'Admin WhatsApp tab must show delivered contactInbox message');

  console.log('Storage/auth, curriculum, continuation modules, admin progress, adaptive AI, MIA_SHIRAN, AI pool failover, in-app WhatsApp chat, and WhatsApp 18:00 daily reports passed.');
} finally {
  globalThis.fetch = originalFetch;
  fs.rmSync(dataDir, { recursive: true, force: true });
}
