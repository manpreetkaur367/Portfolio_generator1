const path = require('path');
const fs = require('fs-extra');
const ejs = require('ejs');

// Simple local "AI" text refinement placeholder.
function localRefineText(text) {
  if (!text) return '';
  let out = text.replace(/\s+/g, ' ').trim();
  if (!/[.!?]$/.test(out)) out += '.';
  if (out.length > 300) out = out.slice(0, 297) + '...';
  return out;
}

async function openAIRefine(text) {
  if (!text) return '';
  const key = process.env.OPENAI_API_KEY;
  if (!key) throw new Error('OPENAI_API_KEY not set');
  const fetch = require('node-fetch');
  const prompt = `Refine the following portfolio blurb to be professional, concise, and impactful. Keep it under 300 characters.\n\nText:\n${text}`;
  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
    body: JSON.stringify({
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'system', content: 'You are a helpful editor.' }, { role: 'user', content: prompt }],
      max_tokens: 200,
      temperature: 0.3
    })
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`OpenAI error: ${res.status} ${body}`);
  }
  const data = await res.json();
  const out = data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content;
  return out ? out.trim() : localRefineText(text);
}

async function renderTemplate(templateName, data) {
  const tplPath = path.join(__dirname, '..', 'templates', templateName + '.ejs');
  const tpl = await fs.readFile(tplPath, 'utf8');
  return ejs.render(tpl, data);
}

async function generate({ profile, outDir, theme = 'light', staticOnly = false }) {
  // refine profile texts (use AI if requested)
  const refined = Object.assign({}, profile);
  const refine = async (t) => {
    if (!t) return '';
    if (typeof useAI !== 'undefined' && useAI) {
      try {
        return await openAIRefine(t);
      } catch (e) {
        console.warn('OpenAI refine failed, falling back to local refine:', e.message);
      }
    }
    return localRefineText(t);
  };

  if (refined.about) refined.about = await refine(refined.about);
  if (Array.isArray(refined.projects)) {
    const proms = refined.projects.map(async (p) => ({
      title: p.title,
      description: await refine(p.description),
      url: p.url || '#',
    }));
    refined.projects = await Promise.all(proms);
  }

  // render static HTML
  const html = await renderTemplate('index', { profile: refined, theme });
  await fs.writeFile(path.join(outDir, 'index.html'), html, 'utf8');

  // copy assets
  await fs.copy(path.join(__dirname, '..', 'templates', 'assets'), path.join(outDir, 'assets'));

  if (!staticOnly) {
    // create a minimal React app scaffold (template)
    const reactDir = path.join(outDir, 'react-template');
    await fs.ensureDir(reactDir);
    await fs.copy(path.join(__dirname, '..', 'templates', 'react'), reactDir);
    // write profile JSON for app
    await fs.writeJson(path.join(reactDir, 'profile.json'), refined, { spaces: 2 });
  }

  // create a ZIP export (optional) - skipped to keep dependencies small
}

module.exports = generate;
