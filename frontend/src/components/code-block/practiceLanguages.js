import Prism from 'prismjs';
import components from 'prismjs/components.json';

const modules = import.meta.glob([
  '/node_modules/prismjs/components/prism-*.js',
  '!/node_modules/prismjs/components/prism-*.min.js',
]);
const available = components.languages;
const loads = new Map();

const preferred = [
  'javascript',
  'java',
  'python',
  'cpp',
  'c',
  'csharp',
  'typescript',
  'go',
  'rust',
  'kotlin',
  'swift',
  'ruby',
  'php',
];
const remaining = Object.keys(available)
  .filter((id) => id !== 'meta' && !preferred.includes(id) && modules[modulePath(id)])
  .sort((left, right) => available[left].title.localeCompare(available[right].title));

export const languages = [...preferred, ...remaining].map((id) => ({
  id,
  label: available[id].title,
}));

function modulePath(id) {
  return `/node_modules/prismjs/components/prism-${id}.js`;
}

export function loadGrammar(id) {
  if (Prism.languages[id]) return Promise.resolve(Prism.languages[id]);
  if (!loads.has(id)) {
    const pending = (async () => {
      const requirements = [available[id]?.require].flat().filter(Boolean);
      for (const requirement of requirements) await loadGrammar(requirement);
      const load = modules[modulePath(id)];
      if (!load) throw new Error(`Missing Prism language: ${id}`);
      await load();
      return Prism.languages[id];
    })();
    loads.set(id, pending);
    pending.catch(() => loads.delete(id));
  }
  return loads.get(id);
}
