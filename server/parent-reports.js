// server/parent-reports.js
// Daily parent progress reports sent via Lomda's WhatsApp sender.
// Config is data-driven: parent -> list of students -> phone.

import { getAppSetting, setAppSetting } from './storage.js';

const PARENT_REPORTS_CONFIG_KEY = 'parent_reports_config';

export const UDI_APPENDIX_TEXT = 'ahead of the English exams on Monday 28.12 — could you please send Aviv photos of the exam-focus book pages? Hadar: pages 32-33 (chapter 1 word list). Maayan: pages 18-29. This way the exact book vocabulary can be added to their exam prep.';

// Nurit phone comes from Lomda booking-invite parent contact (Norit, Hadar/Maayan). Not invented.
const NURIT_PHONE_FROM_SYSTEM = '+972547365335';

export const PARENT_REPORTS_DEFAULT_CONFIG = {
  enabled: true,
  deliveryHour: 18,
  examDate: '2026-12-28',
  parents: [
    { name: 'Udi', phone: '+972544295515', students: ['HADAR', 'MAAYAN'],
      appendix: { pending: true, text: UDI_APPENDIX_TEXT } },
    { name: 'Nurit', phone: NURIT_PHONE_FROM_SYSTEM, students: ['HADAR', 'MAAYAN'],
      appendix: { pending: true, text: UDI_APPENDIX_TEXT } },
  ],
};

export async function loadParentReportsConfig() {
  const saved = await getAppSetting(PARENT_REPORTS_CONFIG_KEY);
  if (saved && typeof saved === 'object' && Array.isArray(saved.parents)) {
    // merge defaults for missing fields (e.g. deliveryHour, appendix)
    if (typeof saved.deliveryHour !== 'number') saved.deliveryHour = PARENT_REPORTS_DEFAULT_CONFIG.deliveryHour;
    if (typeof saved.examDate !== 'string') saved.examDate = PARENT_REPORTS_DEFAULT_CONFIG.examDate;
    for (const p of saved.parents) {
      const def = PARENT_REPORTS_DEFAULT_CONFIG.parents.find((d) => String(d.name).toLowerCase() === String(p.name).toLowerCase());
      if (def) {
        if (!p.appendix && def.appendix) p.appendix = { ...def.appendix };
        // Fill missing phone only when the default has a real system number.
        if ((!p.phone || p.missingNumber) && def.phone) { p.phone = def.phone; delete p.missingNumber; }
        if (typeof p.missingNumber === 'undefined' && !p.phone) p.missingNumber = true;
      }
    }
    // Ensure default parents exist (e.g. Nurit added later).
    for (const def of PARENT_REPORTS_DEFAULT_CONFIG.parents) {
      if (!(saved.parents || []).some((p) => String(p.name).toLowerCase() === String(def.name).toLowerCase())) {
        saved.parents.push({ ...def, appendix: def.appendix ? { ...def.appendix } : undefined });
      }
    }
    return saved;
  }
  // Deep-ish copy so runtime mutations do not alter the constant.
  return JSON.parse(JSON.stringify(PARENT_REPORTS_DEFAULT_CONFIG));
}

export async function saveParentReportsConfig(cfg) {
  await setAppSetting(PARENT_REPORTS_CONFIG_KEY, cfg);
  return cfg;
}

export async function buildStudentSummary(studentKey, deps) {
  const { getAllStudents, getStudentRecord, effectiveStudent, loadProgressForAccount, parseJsonMaybe } = deps;
  const base = (await getAllStudents().catch(() => [])).find((st) => String(st.key).toLowerCase() === String(studentKey).toLowerCase() || String(st.username).toLowerCase() === String(studentKey).toLowerCase());
  const account = base ? await getStudentRecord(base.key) : null;
  const student = base ? effectiveStudent(base, account || {}) : { key: studentKey, username: studentKey, displayName: studentKey, level: 'A1', levelStage: '', moduleStage: 1, learningLanguage: 'English', unitProgress: [] };
  const { record } = base ? await loadProgressForAccount(student.key, account || {}) : { record: null };
  const data = record ? parseJsonMaybe(record.data) : null;
  const currentData = (data && typeof data === 'object') ? data : {};
  const prog = (currentData.prog && typeof currentData.prog === 'object') ? currentData.prog : {};
  const entries = Object.entries(prog);
  const completedExercises = entries.filter(([, it]) => it && it.done).length;
  const totalExercises = entries.length;
  const xp = Number(currentData.xp) || 0;
  const dailyXp = Number(currentData.daily?.xp) || 0;
  const dailyAnswers = Number(currentData.daily?.answers) || 0;
  const streak = Number(currentData.streak) || 0;
  const level = student.level || 'A1';
  const moduleStage = Number(student.moduleStage) || 1;
  // best-effort unit count from progress keys (u1.xxx)
  const byUnit = {};
  for (const [id, it] of entries) {
    const p = String(id).split('.')[0];
    if (!p) continue;
    if (!byUnit[p]) byUnit[p] = { done: 0, total: 0 };
    byUnit[p].total += 1;
    if (it && it.done) byUnit[p].done += 1;
  }
  const unitIds = Object.keys(byUnit);
  const completedUnits = unitIds.filter((k) => byUnit[k].total > 0 && byUnit[k].done >= byUnit[k].total).length;
  const totalUnits = unitIds.length || 0;
  const examPrepDone = Number(currentData.examPrepDone) || 0;
  const examPrepTotal = Number(currentData.examPrepTotal) || 0;
  return {
    key: student.key,
    name: student.displayName || student.username || studentKey,
    learningLanguage: student.learningLanguage || 'English',
    level,
    moduleStage,
    xp,
    dailyXp,
    streak,
    completedExercises,
    totalExercises,
    dailyAnswers,
    completedUnits,
    totalUnits,
    examPrepDone,
    examPrepTotal,
  };
}

function starsFor(s) {
  const done = Number(s.completedUnits) || 0;
  const total = Number(s.totalUnits) || 0;
  if (!total) return '—';
  // Simple, honest star view: 1 star per completed unit, up to 3 shown.
  const n = Math.max(0, Math.min(3, done));
  return '★'.repeat(n) + '☆'.repeat(3 - n);
}

export function buildParentReportText(parent, summaries, examDate) {
  const examLabel = examDate === '2026-12-28' ? 'יום שני 28.12.2026' : examDate;
  const lines = [];
  lines.push('שלום ' + (parent.name || '') + ',');
  lines.push('דוח התקדמות יומי — לומדה');
  lines.push('');
  for (const s of summaries) {
    lines.push('--- ' + (s.name || '') + ' ---');
    const todayLine = (s.dailyAnswers > 0) ? (s.dailyAnswers + ' תשובות היום' + (s.dailyXp ? ' (+' + s.dailyXp + ' XP)' : '')) : 'לא תורגל היום';
    lines.push('מה תרגלו היום: ' + todayLine);
    lines.push('XP היום: ' + (s.dailyXp || 0) + ' | XP סה"כ: ' + (s.xp || 0));
    lines.push('רמה: ' + s.level + ' | יחידה/שלב: ' + s.moduleStage + ' | כוכבים: ' + starsFor(s) + ' (' + (s.completedUnits || 0) + '/' + (s.totalUnits || 0) + ' יחידות)');
    if (s.streak) lines.push('רצף: ' + s.streak + ' ימים רצופים');
    if (s.examPrepTotal > 0) {
      const remaining = Math.max(0, Number(s.examPrepTotal) - Number(s.examPrepDone));
      lines.push('הכנה למבחן (' + examLabel + '): ' + s.examPrepDone + '/' + s.examPrepTotal + ' תרגילים (נותרו ' + remaining + ')');
    } else {
      lines.push('הכנה למבחן (' + examLabel + '): נתוני הכנה לא זמינים בדוח זה עדיין');
    }
    lines.push('');
  }
  lines.push('מבחן האנגלית: ' + examLabel + '. בהצלחה!');
  lines.push('— לומדה');
  return lines.join('\n');
}

export async function generateParentReports(deps) {
  const { loadBotBridge, saveBotBridge, loadWhatsAppConfig, whatsappSendMode } = deps;
  const cfg = await loadParentReportsConfig();
  if (!cfg.enabled) return { ok: true, generated: 0, queued: 0, reports: [] };
  const bridge = await loadBotBridge();
  const reports = [];
  let queued = 0;
  for (const parent of (cfg.parents || [])) {
    const summaries = [];
    for (const sk of (parent.students || [])) {
      summaries.push(await buildStudentSummary(sk, deps));
    }
    let text = buildParentReportText(parent, summaries, cfg.examDate || '2026-12-28');
    const appendixPending = !!(parent.appendix && parent.appendix.pending);
    if (appendixPending && parent.appendix.text) {
      text = text + '\n\n--- בקשה חד-פעמית ---\n' + parent.appendix.text;
    }
    const id = 'parent-report-' + String(parent.phone) + '-' + new Date().toISOString().slice(0, 10);
    const already = (bridge.contactQueue || []).some((m) => m.id === id);
    if (!parent.phone) {
      reports.push({ parent: parent.name, phone: '', students: (parent.students || []), text, queued: false, skipped: 'missing phone number', appendixIncluded: appendixPending });
      // still clear appendix flag
      if (appendixPending) { parent.appendix = { ...(parent.appendix||{}), pending: false }; try { const latest = await loadParentReportsConfig(); const target = (latest.parents||[]).find((p)=>String(p.name)===String(parent.name)); if(target){ target.appendix={...(target.appendix||{}),pending:false}; await saveParentReportsConfig(latest);} }catch{} }
      continue;
    }
    if (!already) {
      bridge.contactQueue = [...(bridge.contactQueue || []), {
        id,
        to: String(parent.phone),
        senderName: 'Lamdaa — דוח התקדמות יומי',
        text,
        createdAt: new Date().toISOString(),
        status: 'pending_sender_pairing',
      }].slice(-30);
      queued++;
    }
    if (appendixPending) {
      parent.appendix = { ...(parent.appendix || {}), pending: false };
      try {
        const latest = await loadParentReportsConfig();
        const target = (latest.parents || []).find((p) => String(p.phone) === String(parent.phone));
        if (target) { target.appendix = { ...(target.appendix || {}), pending: false }; await saveParentReportsConfig(latest); }
      } catch {}
    }
    reports.push({ parent: parent.name, phone: parent.phone, students: (parent.students || []), text, queued: !already, appendixIncluded: appendixPending });
  }
  await saveBotBridge(bridge);
  const waCfg = await loadWhatsAppConfig();
  return { ok: true, generated: reports.length, queued, reports, sendMode: whatsappSendMode(waCfg), note: 'Messages are queued; actual send requires WhatsApp sender pairing on the ASUS.' };
}
