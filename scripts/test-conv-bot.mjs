import assert from 'node:assert/strict';
await import('../public/conv-bot-logic.js');
const L = globalThis.ConvBotLogic;

// assemblePageContext
{
  const ctx = L.assemblePageContext({ route: '#/reading', title: 'The Cat', content: 'a'.repeat(2000), selected: 'meow' });
  assert.equal(ctx.title, 'The Cat');
  assert.ok(ctx.content.length <= L.MAX_CONTEXT_CHARS + 1);
  assert.equal(ctx.selected, 'meow');
  assert.match(ctx.chip, /About this page: The Cat/);
}
// detectLanguage
{
  assert.equal(L.detectLanguage('Hello world'), 'en');
  assert.equal(L.detectLanguage('שלום עולם'), 'he');
  assert.equal(L.detectLanguage(''), 'en');
}
// parseBotJson
{
  const p = L.parseBotJson('{"reply":"Hi!","translation":"שלום","corrections":[{"wrong":"I goes","right":"I go","why":"grammar","translit":"אי גו","pronunciation":"goh"}],"suggestions":["ok"],"words":[{"en":"go","he":"ללכת"}],"praise":"good","suggestedSentences":[{"text":"I go to school","level":"A1","difficulty":"easy"}],"contextUsed":true}');
  assert.equal(p.reply, 'Hi!');
  assert.equal(p.corrections.length, 1);
  assert.equal(p.corrections[0].translit, 'אי גו');
  assert.equal(p.suggestedSentences.length, 1);
}
// diffWords
{
  const d = L.diffWords('I goes home', 'I go home');
  assert.ok(d.length >= 3);
}
// transliterate
{
  const t = L.transliterateEnToHe('hello');
  assert.ok(t.length > 0);
}
// syllableBreak
{
  assert.ok(L.syllableBreak('hello').length > 0);
}
// isPilotUser
{
  assert.equal(L.isPilotUser({ username: 'AVIV' }), true);
  assert.equal(L.isPilotUser({ id: 'AVIV' }), true);
  assert.equal(L.isPilotUser({ username: 'אביב' }), true);
}
// shouldShowBubble
{
  assert.equal(L.shouldShowBubble({ id: 'AVIV' }, { hostname: 'example.com' }), true);
  assert.equal(L.shouldShowBubble({ id: 'OTHER' }, { hostname: 'example.com' }), false);
  assert.equal(L.shouldShowBubble({ id: 'OTHER' }, { hostname: 'localhost' }), true);
  assert.equal(L.shouldShowBubble(null, { hostname: 'example.com' }), false);
  assert.equal(L.shouldShowBubble(undefined, { hostname: 'example.com' }), false);
}
// transition
{
  assert.equal(L.transition(L.STATES.IDLE, 'send'), L.STATES.THINKING);
  assert.equal(L.transition(L.STATES.THINKING, 'ai_done'), L.STATES.SPEAKING);
  assert.equal(L.transition(L.STATES.SPEAKING, 'interrupt'), L.STATES.IDLE);
}
// buildSystemPrompt includes page context
{
  const ctx = L.assemblePageContext({ title: 'Cats', content: 'Cats meow.' });
  const sp = L.buildSystemPrompt(ctx, { name: 'Aviv', level: 'A1' });
  assert.match(sp, /Cats/);
  assert.match(sp, /PAGE CONTEXT/);
}
// buildMessages
{
  const msgs = L.buildMessages('SYS', [{ role: 'user', text: 'hi' }, { role: 'assistant', text: 'hello' }], 'how are you?');
  assert.equal(msgs[0].role, 'system');
  assert.equal(msgs[msgs.length - 1].role, 'user');
  assert.equal(msgs[msgs.length - 1].content, 'how are you?');
}
// intentFromText
{
  assert.equal(L.intentFromText('What does this mean?', true), L.INTENTS.PAGE_QUESTION);
}

console.log('test-conv-bot: all passed');