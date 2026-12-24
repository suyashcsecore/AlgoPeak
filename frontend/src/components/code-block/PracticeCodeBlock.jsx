import { useEffect, useId, useRef, useState } from 'react';
import Prism from 'prismjs';
import { languages, loadGrammar } from './practiceLanguages.js';
import './PracticeCodeBlock.css';

function renderTokens(tokens) {
  return tokens.map((token, index) => {
    if (typeof token === 'string') return token;
    const classes = ['token', token.type, ...[token.alias].flat().filter(Boolean)];
    return (
      <span className={classes.join(' ')} key={index}>
        {Array.isArray(token.content) ? renderTokens(token.content) : token.content}
      </span>
    );
  });
}

const extensions = {
  javascript: 'js',
  java: 'java',
  python: 'py',
  cpp: 'cpp',
  c: 'c',
  csharp: 'cs',
  typescript: 'ts',
  go: 'go',
  rust: 'rs',
  kotlin: 'kt',
  swift: 'swift',
  ruby: 'rb',
  php: 'php',
};

export default function PracticeCodeBlock({ problemId, title, starter }) {
  const [language, setLanguage] = useState('javascript');

  return (
    <CodeEditor
      key={language}
      problemId={problemId}
      title={title}
      starter={starter[language] ?? ''}
      language={language}
      onLanguageChange={setLanguage}
    />
  );
}

function CodeEditor({ problemId, title, starter, language, onLanguageChange }) {
  const id = useId();
  const gutter = useRef(null);
  const preview = useRef(null);
  const storageKey = `algopeak:solution:${problemId}${language === 'javascript' ? '' : `:${language}`}`;
  const label = languages.find((option) => option.id === language).label;
  const extension = extensions[language];
  const filename =
    (language === 'java' ? 'Solution' : problemId) + (extension ? `.${extension}` : '');
  const [grammar, setGrammar] = useState(() => Prism.languages[language]);

  useEffect(() => {
    let current = true;
    loadGrammar(language).then(
      (loaded) => {
        if (current) setGrammar(loaded);
      },
      () => {
        if (current) setStatus('Syntax highlighting unavailable');
      },
    );
    return () => {
      current = false;
    };
  }, [language]);
  const [code, setCode] = useState(() => {
    try {
      return localStorage.getItem(storageKey) ?? starter;
    } catch {
      return starter;
    }
  });
  const [status, setStatus] = useState('');
  const [activeLine, setActiveLine] = useState(0);
  const [scrollTop, setScrollTop] = useState(0);

  function syncSelection(event) {
    const editor = event.currentTarget;
    setActiveLine(editor.value.slice(0, editor.selectionStart).split('\n').length - 1);
  }

  function updateCode(event) {
    const next = event.target.value;
    setCode(next);
    setStatus('');
    try {
      localStorage.setItem(storageKey, next);
    } catch {
      // Keep the editor usable when browser storage is unavailable.
    }
  }

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(code);
      setStatus('Copied');
    } catch {
      setStatus('Copy unavailable');
    }
  }

  return (
    <div className="practice-code">
      <div className="practice-code-header">
        <label htmlFor={id}>{filename}</label>
        <select
          className="practice-code-language"
          aria-label={`Language for ${title}`}
          value={language}
          onChange={(event) => onLanguageChange(event.target.value)}
        >
          {languages.map(({ id: value, label }) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
        <button type="button" onClick={copyCode} aria-label="Copy code" title="Copy code">
          <svg
            viewBox="0 0 24 24"
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            aria-hidden="true"
          >
            {status === 'Copied' ? (
              <path d="m5 12 4 4L19 6" />
            ) : (
              <>
                <rect x="8" y="8" width="12" height="12" rx="2" />
                <path d="M5 16H4V6a2 2 0 0 1 2-2h10v1" />
              </>
            )}
          </svg>
        </button>
        <span className="practice-code-status" role="status">
          {status}
        </span>
      </div>
      <div className="practice-code-body">
        <div
          className="practice-code-highlight"
          aria-hidden="true"
          style={{ '--line': activeLine, '--scroll-top': `${scrollTop}px` }}
        />
        <div ref={gutter} className="practice-code-lines" aria-hidden="true">
          {Array.from({ length: code.split('\n').length }, (_, index) => (
            <div key={index}>{index + 1}</div>
          ))}
        </div>
        <div className="practice-code-editor">
          <pre ref={preview} aria-hidden="true">
            {grammar ? renderTokens(Prism.tokenize(code + '\n', grammar)) : code + '\n'}
          </pre>
          <textarea
            id={id}
            aria-label={`${label} solution for ${title}`}
            value={code}
            onChange={updateCode}
            onSelect={syncSelection}
            onScroll={(event) => {
              const { scrollTop, scrollLeft } = event.currentTarget;
              setScrollTop(scrollTop);
              gutter.current.scrollTop = scrollTop;
              preview.current.scrollTop = scrollTop;
              preview.current.scrollLeft = scrollLeft;
            }}
            wrap="off"
            spellCheck={false}
            autoCapitalize="off"
            autoComplete="off"
          />
        </div>
      </div>
    </div>
  );
}
