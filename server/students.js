export const STUDENTS = Object.freeze([
  { username: 'גפן', key: 'GEFEN', level: 'A1', levelStage: 'תחילת A1', gender: 'female', interests: ['ריקוד', 'חיות', 'טבע'] },
  { username: 'בארי', displayName: 'Beeri', aliases: ['beeri', 'barry'], key: 'BARRY', level: 'A2', targetLevel: 'B1', levelStage: 'מתקרב ל-B1', gender: 'male', interests: ['כדורגל', 'ספורט', 'חיות', 'טבע', 'מדע', 'עובדות מעניינות', 'העולם'] },
  { username: 'שקד', key: 'SHAKED', level: 'A1', levelStage: 'תחילת A1', gender: 'female', interests: ['ריקוד', 'חיות', 'טבע'] },
  { username: 'מעיין', key: 'MAAYAN', level: 'A1', levelStage: 'תחילת A1', gender: 'male', interests: ['חיות', 'טבע', 'עובדות מעניינות', 'העולם', 'הומור'] },
  { username: 'הדר', key: 'HADAR', level: 'A2', targetLevel: 'B1', levelStage: 'מתקרב ל-B1', gender: 'male', interests: ['ספורט', 'עובדות מעניינות', 'מדע', 'טבע', 'העולם'] },
  { username: 'מיה', key: 'MIA', level: 'A1', levelStage: 'תחילת A1', gender: 'female', interests: [] },
  { username: 'יולי', displayName: 'Yuli', key: 'YULI', level: 'B1', levelStage: 'B1', gender: 'female', nativeLanguage: 'Spanish', uiLanguage: 'es', learningLanguage: 'English', interests: ['cocina', 'negocios', 'arquitectura', 'moda'] },
  { username: 'אביב', displayName: 'Aviv', key: 'AVIV', level: 'A2', levelStage: 'A2', gender: 'male', nativeLanguage: 'Hebrew', uiLanguage: 'he', learningLanguage: 'French', interests: [] },
  {
    username: 'מילא',
    displayName: 'Mila',
    aliases: ['mila'],
    key: 'MILA',
    level: 'Pre-A1',
    targetLevel: 'A1',
    levelStage: 'התחלת אנגלית (Pre-A1)',
    gender: 'female',
    nativeLanguage: 'Hebrew',
    uiLanguage: 'he',
    learningLanguage: 'English',
    interests: ['חיות', 'ציור ויצירה', 'משחקים', 'משפחה וחברים'],
  },
  {
    username: 'מיה ש.',
    displayName: 'מיה ש.',
    aliases: ['מיה ש', 'מיה שירן', 'מיה2', 'maya s', 'mia s'],
    key: 'MIA_SHIRAN',
    level: 'A1',
    levelStage: 'תחילת A1',
    gender: 'female',
    nativeLanguage: 'Hebrew',
    uiLanguage: 'he',
    learningLanguage: 'English',
    interests: ['חיות', 'טבע', 'סיפורים', 'מוזיקה', 'משחקים'],
  },
]);

export function studentByUsername(username) {
  const normalized = String(username || '').trim().toLocaleLowerCase('he');
  return STUDENTS.find((student) => (
    student.username.toLocaleLowerCase('he') === normalized
    || (student.displayName && student.displayName.toLocaleLowerCase('he') === normalized)
    || (Array.isArray(student.aliases) && student.aliases.some((a) => a.toLocaleLowerCase('he') === normalized))
  )) || null;
}
