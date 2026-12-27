/* ================= Authenticated progress sync =================
   Each student signs in with a username and password. The server scopes
   progress requests to the authenticated student record.
   =============================================================== */
(function () {
  const TOKEN_KEY = 'auth_token';
  const USER_KEY = 'auth_user';
  const ADMIN_TOKEN_KEY = 'admin_token';
  const ADMIN_USER_KEY = 'admin_user';
  const ADMIN_IMPERSONATION_KEY = 'admin_impersonation_session';
  const DEBOUNCE_MS = 2000;

  function readImpersonationSession() {
    try {
      return JSON.parse(sessionStorage.getItem(ADMIN_IMPERSONATION_KEY) || 'null');
    } catch {
      return null;
    }
  }

  let impersonationSession = readImpersonationSession();
  let authToken = impersonationSession?.token || localStorage.getItem(ADMIN_TOKEN_KEY) || localStorage.getItem(TOKEN_KEY) || '';
  let syncEnabled = Boolean(authToken);
  let storageMode = 'local';
  let syncTimer = null;
  let retryTimer = null;
  let pending = null;
  let lastSyncedAt = 0;
  let online = navigator.onLine;
  let busy = false;
  const listeners = new Set();

  function emit(event, payload) {
    listeners.forEach((fn) => {
      try {
        fn(event, payload);
      } catch (e) {
        console.warn('[sync] listener error', e);
      }
    });
  }

  function apiRequest(path, options = {}) {
    const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
    if (authToken && !headers.Authorization) headers.Authorization = `Bearer ${authToken}`;
    return fetch(`/api${path}`, { ...options, headers }).then(async (res) => {
      const text = await res.text();
      let body = null;
      try {
        body = text ? JSON.parse(text) : null;
      } catch {
        body = null;
      }
      if (!res.ok) {
        const err = new Error((body && (body.error || body.message)) || `HTTP ${res.status}`);
        err.status = res.status;
        throw err;
      }
      return body;
    });
  }

  function user() {
    if (impersonationSession) return impersonationSession.user || null;
    try {
      return JSON.parse(localStorage.getItem(USER_KEY) || 'null');
    } catch {
      return null;
    }
  }

  function setSession(token, account) {
    authToken = token || '';
    syncEnabled = Boolean(authToken);
    if (authToken) {
      localStorage.setItem(TOKEN_KEY, authToken);
      if (account) localStorage.setItem(USER_KEY, JSON.stringify(account));
    } else {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
    }
    emit('session', { user: account || user(), syncEnabled });
  }

  function finishAdminImpersonation() {
    if (!impersonationSession) return null;
    const previous = impersonationSession.previous || {};
    sessionStorage.removeItem(ADMIN_IMPERSONATION_KEY);
    impersonationSession = null;
    pending = null;
    clearTimeout(syncTimer);
    clearTimeout(retryTimer);
    setSession(previous.token || '', previous.user || null);
    return previous.user || null;
  }

  async function load() {
    if (!syncEnabled) return { data: null, skipped: true };
    const result = await apiRequest('/progress');
    storageMode = result.storage || storageMode;
    lastSyncedAt = Date.now();
    emit('loaded', result);
    return result;
  }

  async function curriculum() {
    const result = await apiRequest('/curriculum');
    emit('curriculum', result);
    return result;
  }

  async function advanceModuleStage(stage) {
    const result = await apiRequest('/curriculum/advance-stage', {
      method: 'POST',
      body: JSON.stringify(stage ? { stage } : {}),
    });
    if (result?.user) setSession(authToken, result.user);
    emit('curriculum', result);
    return result;
  }

  function aiChat(messages, options = {}) {
    return apiRequest('/ai/chat', {
      method: 'POST',
      body: JSON.stringify({ messages, ...options }),
    });
  }

  function geminiChat(messages, options = {}) {
    return apiRequest('/ai/gemini-chat', {
      method: 'POST',
      body: JSON.stringify({ messages, ...options }),
    });
  }

  async function geminiStream(messages, context = {}, onDelta = () => {}) {
    const headers = { 'Content-Type': 'application/json' };
    if (authToken) headers.Authorization = `Bearer ${authToken}`;
    const res = await fetch('/api/ai/gemini-stream', {
      method: 'POST',
      headers,
      body: JSON.stringify({ messages, context }),
    });
    if (!res.ok) {
      let msg = `HTTP ${res.status}`;
      try {
        const errData = await res.json();
        if (errData?.error) msg = errData.error;
      } catch {}
      throw new Error(msg);
    }
    const ctype = (res.headers.get('content-type') || '').toLowerCase();
    if (!res.body || !ctype.includes('text/event-stream')) {
      const data = await res.json().catch(() => ({}));
      const text = String(data?.choices?.[0]?.message?.content || '').trim();
      if (text) onDelta(text, text);
      return { text, provider: data?._provider?.name || 'Gemini' };
    }
    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';
    let fullText = '';
    let provider = 'Gemini';
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop() || '';
      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed.startsWith('data:')) continue;
        const jsonStr = trimmed.slice(5).trim();
        if (!jsonStr || jsonStr === '[DONE]') continue;
        let evt = null;
        try { evt = JSON.parse(jsonStr); } catch { continue; }
        if (evt.error) throw new Error(evt.error);
        if (evt.delta) {
          fullText += evt.delta;
          onDelta(evt.delta, fullText);
        }
        if (evt.provider) provider = evt.provider;
      }
    }
    return { text: fullText, provider };
  }

  function aiAdaptiveBooster(options = {}) {
    return apiRequest('/ai/adaptive-booster', {
      method: 'POST',
      body: JSON.stringify(options),
    });
  }

  async function login(username, password) {
    const result = await apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    });
    storageMode = result.storage || storageMode;
    if (impersonationSession) {
      sessionStorage.removeItem(ADMIN_IMPERSONATION_KEY);
      impersonationSession = null;
    }
    setSession(result.token, result.user);
    return result.user;
  }
  async function googleLogin(credential) {
    const result = await apiRequest('/auth/google', {
      method: 'POST',
      body: JSON.stringify({ credential }),
    });
    storageMode = result.storage || storageMode;
    setSession(result.token, result.user);
    return result.user;
  }
  async function googleLoginAdmin(credential) {
    const result = await apiRequest('/auth/admin/google', {
      method: 'POST',
      body: JSON.stringify({ credential }),
    });
    setSession(result.token, result.user);
    return result.user;
  }
  function getGoogleLink() { return apiRequest('/student/google-link'); }
  function linkGoogle(credential) { return apiRequest('/student/link-google', { method:'POST', body: JSON.stringify({ credential }) }); }
  function unlinkGoogle() { return apiRequest('/student/unlink-google', { method:'POST', body: JSON.stringify({}) }); }
  function adminGetGoogleLink() { return apiRequest('/admin/google-link'); }
  function adminLinkGoogle(credential) { return apiRequest('/admin/link-google', { method:'POST', body: JSON.stringify({ credential }) }); }
  function adminUnlinkGoogle() { return apiRequest('/admin/unlink-google', { method:'POST', body: JSON.stringify({}) }); }


  function personalVocab(){ return apiRequest('/personal-vocab'); }

  function newsFeed(params={}) {
    const q = new URLSearchParams(params).toString();
    return apiRequest('/news/feed' + (q?('?'+q):''));
  }
  function newsNotifications(){ return apiRequest('/news/notifications'); }
  function newsMarkRead(id){ return apiRequest('/news/'+encodeURIComponent(id)+'/read',{method:'POST'}); }
  function newsBookmark(id){ return apiRequest('/news/'+encodeURIComponent(id)+'/bookmark',{method:'POST'}); }
  function newsNotifRead(id){ return apiRequest('/news/notifications/'+encodeURIComponent(id)+'/read',{method:'POST'}); }
  function vapidPublicKey(){ return apiRequest('/push/vapid-public-key'); }
  function pushSubscribe(sub){ return apiRequest('/push/subscribe',{method:'POST',body:JSON.stringify(sub||{})}); }

  function newsInterestsGet(){ return apiRequest('/news/interests'); }
  function newsInterestsSet(interests){ return apiRequest('/news/interests',{method:'POST',body:JSON.stringify({interests})}); }
  function newsSourcesGet(){ return apiRequest('/news/sources'); }
  function newsSourcesSet(sources){ return apiRequest('/news/sources',{method:'POST',body:JSON.stringify({sources})}); }
  function newsRefresh(){ return apiRequest('/news/refresh',{method:'POST'}); }
  async function saveAssessment(payload) {
    return await apiRequest('/student/assessment', {
      method: 'POST',
      body: JSON.stringify(payload || {}),
    });
  }

  async function signup(registrationData) {
    const result = await apiRequest('/auth/signup', {
      method: 'POST',
      body: JSON.stringify(registrationData),
    });
    storageMode = result.storage || storageMode;
    if (impersonationSession) {
      sessionStorage.removeItem(ADMIN_IMPERSONATION_KEY);
      impersonationSession = null;
    }
    setSession(result.token, result.user);
    return result;
  }

  async function activate(username, code, password) {
    const result = await apiRequest('/auth/activate', {
      method: 'POST',
      body: JSON.stringify({ username, code, password }),
    });
    storageMode = result.storage || storageMode;
    if (impersonationSession) {
      sessionStorage.removeItem(ADMIN_IMPERSONATION_KEY);
      impersonationSession = null;
    }
    setSession(result.token, result.user);
    return result.user;
  }

  function adminRequest(path, options = {}) {
    const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
    const token = localStorage.getItem(ADMIN_TOKEN_KEY) || '';
    if (token) headers.Authorization = `Bearer ${token}`;
    return fetch(`/api${path}`, { ...options, headers }).then(async (res) => {
      const text = await res.text();
      let body = null;
      try {
        body = text ? JSON.parse(text) : null;
      } catch {
        body = null;
      }
      if (!res.ok) {
        const err = new Error((body && (body.error || body.message)) || `HTTP ${res.status}`);
        err.status = res.status;
        throw err;
      }
      return body;
    });
  }

  async function adminLogin(username, password) {
    const result = await adminRequest('/auth/admin/login', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    });
    localStorage.setItem(ADMIN_TOKEN_KEY, result.token);
    localStorage.setItem(ADMIN_USER_KEY, JSON.stringify(result.user));
    // The admin token is a valid session for all API calls (news, etc.).
    authToken = result.token;
    if (result.user?.linkedStudentKey && result.user?.student) {
      authUser = { ...result.user.student, isAdmin: true, mergedAdminSession: true };
      localStorage.setItem(STORAGE_KEYS.TOKEN, authToken);
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(authUser));
      emit('login', authUser);
    } else {
      authUser = { ...result.user, isAdmin: true };
      localStorage.setItem(STORAGE_KEYS.TOKEN, authToken);
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(authUser));
      emit('login', authUser);
    }
    return result.user;
  }

  function adminLogout() {
    localStorage.removeItem(ADMIN_TOKEN_KEY);
    localStorage.removeItem(ADMIN_USER_KEY);
    // Clear merged student session too.
    if (authUser?.mergedAdminSession) logout();
  }

  function adminStudents() {
    return adminRequest('/admin/students');
  }

  function adminAiModels() {
    return adminRequest('/admin/ai/models');
  }

  function adminSaveAiModels(settings) {
    return adminRequest('/admin/ai/models', {
      method: 'PUT',
      body: JSON.stringify(settings),
    });
  }

  function adminTestAiModel(providerId) {
    return adminRequest('/admin/ai/models/test', {
      method: 'POST',
      body: JSON.stringify({ providerId }),
    });
  }

  async function adminEnterStudent(key) {
    if (impersonationSession) throw new Error('כבר פועלת כניסה לחשבון תלמיד');
    if (pending) {
      await flush();
      if (pending) throw new Error('ההתקדמות הקודמת עדיין לא הסתנכרנה. בדקי חיבור ונסי שוב.');
    }
    const result = await adminRequest(`/admin/students/${encodeURIComponent(key)}/impersonate`, { method: 'POST' });
    const previous = {
      token: localStorage.getItem(TOKEN_KEY) || '',
      user: user(),
    };
    impersonationSession = { token: result.token, user: result.user, previous };
    sessionStorage.setItem(ADMIN_IMPERSONATION_KEY, JSON.stringify(impersonationSession));
    authToken = result.token;
    syncEnabled = true;
    pending = null;
    clearTimeout(syncTimer);
    clearTimeout(retryTimer);
    emit('session', { user: result.user, syncEnabled, impersonated: true });
    return result.user;
  }

  async function adminExitStudent() {
    if (!impersonationSession) return null;
    if (pending) {
      await flush();
      if (pending) throw new Error('התקדמות התלמיד עדיין לא הסתנכרנה. התחברי לרשת ונסי שוב כדי לא לאבד שינויים.');
    }
    return finishAdminImpersonation();
  }

  function adminImpersonatingStudent() {
    return impersonationSession?.user || null;
  }

  function adminIssueResetCode(key) {
    return adminRequest(`/admin/students/${encodeURIComponent(key)}/reset-code`, { method: 'POST' });
  }

  function adminSetPassword(key, password) {
    return adminRequest(`/admin/students/${encodeURIComponent(key)}/set-password`, {
      method: 'POST',
      body: JSON.stringify({ password }),
    });
  }

  function adminGenerateCurriculum(key, prompt, options = {}) {
    return adminRequest(`/admin/students/${encodeURIComponent(key)}/curriculum`, {
      method: 'POST',
      body: JSON.stringify({ prompt, ...options }),
    });
  }

  function adminApproveNextCurriculum(key) {
    return adminRequest(`/admin/students/${encodeURIComponent(key)}/approve-next-curriculum`, {
      method: 'POST',
    });
  }

  function adminAdvanceModuleStage(key, stage) {
    return adminRequest(`/admin/students/${encodeURIComponent(key)}/advance-module`, {
      method: 'POST',
      body: JSON.stringify(stage ? { stage } : {}),
    });
  }

  function adminCurriculumReports(key) {
    return adminRequest(`/admin/students/${encodeURIComponent(key)}/curriculum-reports`);
  }

  function config() {
    return fetch('/api/config').then(async (res) => {
      const body = await res.json();
      if (!res.ok) throw new Error(body.error || `HTTP ${res.status}`);
      return body;
    });
  }

  function logout() {
    if (impersonationSession) {
      finishAdminImpersonation();
      return;
    }
    setSession('', null);
    pending = null;
    clearTimeout(syncTimer);
    clearTimeout(retryTimer);
  }

  function stampLocal(state) {
    const copy = JSON.parse(JSON.stringify(state));
    copy.updated_at = new Date().toISOString();
    return copy;
  }

  function scheduleRetry() {
    clearTimeout(retryTimer);
    retryTimer = setTimeout(() => {
      retryTimer = null;
      flush();
    }, 15000);
  }

  async function flush() {
    if (!syncEnabled || busy || !pending || !online) return;
    busy = true;
    clearTimeout(syncTimer);
    syncTimer = null;
    const snapshot = pending;
    let retryNeeded = false;
    try {
      const body = JSON.stringify({ data: snapshot, client_updated_at: snapshot.updated_at });
      const result = await apiRequest('/progress', {
        method: 'POST',
        body,
        ...(new Blob([body]).size <= 60_000 ? { keepalive: true } : {}),
      });
      storageMode = result.storage || storageMode;
      if (pending === snapshot) pending = null;
      lastSyncedAt = Date.now();
      emit('saved', result);
    } catch (e) {
      if (e.status === 401) {
        if (impersonationSession) {
          const previousUser = finishAdminImpersonation();
          emit('impersonation-ended', { expired: true, user: previousUser });
        } else {
          logout();
          emit('unauthorized');
        }
      } else if (e.status === 409) {
        try {
          const remote = await apiRequest('/progress');
          if (remote && remote.data) {
            if (pending === snapshot) pending = null;
            emit('conflict', remote);
          } else {
            retryNeeded = true;
          }
        } catch (pullErr) {
          console.warn('[sync] conflict pull failed:', pullErr.message);
          retryNeeded = true;
        }
      } else {
        if (pending === snapshot) pending = snapshot;
        retryNeeded = true;
        emit('error', e);
      }
    } finally {
      busy = false;
      if (retryNeeded) scheduleRetry();
      if (!retryNeeded && pending && pending !== snapshot) flush();
    }
  }

  function save(state) {
    if (!syncEnabled) return;
    pending = stampLocal(state);
    clearTimeout(syncTimer);
    syncTimer = setTimeout(flush, DEBOUNCE_MS);
  }

  async function init() {
    if (!syncEnabled) {
      emit('unauthorized');
      return { user: null };
    }
    try {
      const result = await apiRequest('/auth/me');
      storageMode = result.storage || storageMode;
      const stored = user() || {};
      const account = { ...stored, ...(result.user || {}) };
      setSession(authToken, account);
      await curriculum();
      await load();
      return { user: account };
    } catch (e) {
      if (e.status === 401) {
        if (impersonationSession) {
          const previousUser = finishAdminImpersonation();
          emit('impersonation-ended', { expired: true, user: previousUser });
        } else {
          setSession('', null);
          emit('unauthorized');
        }
      } else {
        emit('error', e);
      }
      return { user: user(), error: e.message };
    }
  }

  function markOnline() {
    online = true;
    emit('online');
    if (pending) flush();
  }
  function markOffline() {
    online = false;
    emit('offline');
  }
  window.addEventListener('online', markOnline);
  window.addEventListener('offline', markOffline);
  document.addEventListener('visibilitychange', () => {
    if (pending && syncEnabled) flush();
  });
  window.addEventListener('pagehide', () => {
    clearTimeout(syncTimer);
    syncTimer = null;
    if (pending && syncEnabled) flush();
  });

  window.apiSync = {
    init,
    isEnabled: () => syncEnabled,
    isOnline: () => online,
    token: () => authToken,
    user,
    login,
    googleLogin,
    googleLoginAdmin,
    getGoogleLink, linkGoogle, unlinkGoogle,
    adminGetGoogleLink, adminLinkGoogle, adminUnlinkGoogle,
    personalVocab,
    newsFeed,
    newsNotifications,
    newsMarkRead,
    newsBookmark,
    newsNotifRead,
    vapidPublicKey,
    pushSubscribe,
    newsInterestsGet,
    newsInterestsSet,
    newsSourcesGet,
    newsSourcesSet,
    usageTrack: (event, meta) => apiRequest("/usage/event", { method:"POST", body: JSON.stringify({ event, meta: meta||{} }) }),
    saveAssessment,
    signup,
    activate,
    requestReset: (username, studentPhone = '') => apiRequest('/auth/request-reset', {
      method: 'POST',
      body: JSON.stringify({ username, studentPhone }),
    }),
    logout,
    load,
    curriculum,
    advanceModuleStage,
    aiChat,
    geminiChat,
    geminiStream,
    aiAdaptiveBooster,
    save,
    flush,
    lastSyncedAt: () => lastSyncedAt,
    storage: () => storageMode,
    on: (fn) => {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
  };
  window.adminApi = {
    login: adminLogin,
    logout: adminLogout,
    isEnabled: () => Boolean(localStorage.getItem(ADMIN_TOKEN_KEY)),
    user: () => {
      try {
        return JSON.parse(localStorage.getItem(ADMIN_USER_KEY) || 'null');
      } catch {
        return null;
      }
    },
    students: adminStudents,
    aiModels: adminAiModels,
    saveAiModels: adminSaveAiModels,
    testAiModel: adminTestAiModel,
    getWhatsAppReports: () => adminRequest('/admin/whatsapp-reports'),
    getWhatsAppBot: () => adminRequest('/admin/whatsapp-bot'),
    pairWhatsAppBot: (phone, cancel) => adminRequest('/admin/whatsapp-bot/pair', {
      method: 'POST',
      body: JSON.stringify(cancel ? { cancel: true } : { phone }),
    }),
    reconnectWhatsAppBot: () => adminRequest('/admin/whatsapp-bot/reconnect', {
      method: 'POST',
      body: JSON.stringify({}),
    }),
    saveWhatsAppReports: (payload) => adminRequest('/admin/whatsapp-reports', {
      method: 'PUT',
      body: JSON.stringify(payload || {}),
    }),
    markWhatsAppReportSent: (studentKey) => adminRequest(`/admin/whatsapp-reports/${encodeURIComponent(studentKey)}/mark-sent`, {
      method: 'POST',
      body: JSON.stringify({}),
    }),
    enterStudent: adminEnterStudent,
    exitStudent: adminExitStudent,
    impersonatingStudent: adminImpersonatingStudent,
    issueResetCode: adminIssueResetCode,
    setPassword: adminSetPassword,
    generateCurriculum: adminGenerateCurriculum,
    optimizeStudent: (key, focusTopic = '') => adminRequest(`/admin/students/${encodeURIComponent(key)}/optimize`, {
      method: 'POST',
      body: JSON.stringify(focusTopic ? { focusTopic } : {}),
    }),
    approveNextCurriculum: adminApproveNextCurriculum,
    advanceModuleStage: adminAdvanceModuleStage,
    curriculumReports: adminCurriculumReports,
    usageSummary: () => adminRequest("/admin/usage"),
    usageSend: (date) => adminRequest("/admin/usage/send", { method:"POST", body: JSON.stringify(date ? { date } : {}) }),
  };
  window.apiSync.config = config;
  window.apiSync.getParentPhones = () => apiRequest('/student/parent-phones');
  window.apiSync.saveParentPhones = (parentPhones, parentNames, reportFrequency) => apiRequest('/student/parent-phones', {
    method: 'PUT',
    body: JSON.stringify({
      parentPhones: Array.isArray(parentPhones) ? parentPhones : [],
      ...(Array.isArray(parentNames) ? { parentNames } : {}),
      ...(reportFrequency ? { reportFrequency } : {}),
    }),
  });
  window.apiSync.gefenExamPrep = () => apiRequest('/student/gefen-exam-prep');
  window.apiSync.saveGefenExamPrep = (payload) => apiRequest('/student/gefen-exam-prep', {
    method: 'POST',
    body: JSON.stringify(payload || {}),
  });
  window.apiSync.baeriQuizPrep = () => apiRequest('/student/baeri-quiz-prep');
  window.apiSync.saveBaeriQuizPrep = (payload) => apiRequest('/student/baeri-quiz-prep', {
    method: 'POST',
    body: JSON.stringify(payload || {}),
  });
  window.apiSync.shakedExamPrep = () => apiRequest('/student/shaked-exam-prep');
  window.apiSync.saveShakedExamPrep = (payload) => apiRequest('/student/shaked-exam-prep', {
    method: 'POST',
    body: JSON.stringify(payload || {}),
  });

  window.apiInit = init;
  window.apiLoadProgress = load;
  window.apiSaveProgress = save;
  window.scheduleSync = save;
  window.apiLogout = logout;
  window.apiLogin = login;
  Object.defineProperty(window, 'syncEnabled', { get: () => syncEnabled, configurable: true });
})();
