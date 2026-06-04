import { useState, useEffect, useRef } from 'react';
import './Hero.css';

// Длинные фрагменты кода
const codeSnippets = [
  `import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('https://api.example.com/data')
      .then((response) => {
        if (!response.ok) throw new Error('Network error');
        return response.json();
      })
      .then((data) => {
        setData(data);
        setLoading(false);
      })
      .catch((error) => {
        setError(error.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="loading">Загрузка...</div>;
  if (error) return <div className="error">Ошибка: {error}</div>;

  return (
    <div className="app">
      <header className="header">
        <h1>Мои проекты</h1>
        <nav>
          <a href="/">Главная</a>
          <a href="/about">Обо мне</a>
          <a href="/contact">Контакты</a>
        </nav>
      </header>
      <main>
        <section className="hero">
          <h2>Привет, я Георгий</h2>
          <p>Frontend-разработчик</p>
        </section>
        <section className="skills">
          <h3>Навыки</h3>
          <ul>
            {['HTML', 'CSS', 'JS', 'React', 'Git'].map(skill => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </section>
      </main>
      <footer>© 2026 Geo_Dev</footer>
    </div>
  );
}

export default App;`,
  `:root {
  --color-bg: #f5f2ee;
  --color-text: #0e0e0e;
  --color-accent: #e84545;
  --color-border: #0e0e0e;
  --font-mono: 'JetBrains Mono', monospace;
  --font-sans: 'Space Grotesk', sans-serif;
}

*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth;
  font-size: 16px;
}

body {
  font-family: var(--font-sans);
  background-color: var(--color-bg);
  color: var(--color-text);
  line-height: 1.6;
}

.container {
  max-width: 1440px;
  margin: 0 auto;
  padding: 0 32px;
}

.grid {
  display: grid;
  grid-template-columns: 1fr 260px;
}

.btn {
  padding: 11px 22px;
  border-radius: 999px;
  font-weight: 700;
  font-size: 12px;
  letter-spacing: 0.02em;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-primary {
  background-color: var(--color-accent);
  color: #fff;
  border: 1.5px solid var(--color-accent);
}

.btn-primary:hover {
  background-color: #c73333;
  transform: translateY(-1px);
}

.btn-outline {
  background: transparent;
  color: var(--color-text);
  border: 1.5px solid var(--color-text);
}

.btn-outline:hover {
  background: var(--color-text);
  color: var(--color-bg);
}

/* Типографика */
h1 {
  font-size: 50px;
  font-weight: 700;
  letter-spacing: -2.5px;
  line-height: 0.95;
}

h2 {
  font-size: 36px;
  font-weight: 700;
  letter-spacing: -1.5px;
}

p {
  font-size: 13px;
  color: #555;
}

code {
  font-family: var(--font-mono);
  background: #f0ede8;
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 0.9em;
}`,
  `async function fetchGitHubProjects(username) {
  const response = await fetch(
    \`https://api.github.com/users/\${username}/repos\`
  );
  
  if (!response.ok) {
    throw new Error(\`HTTP error! status: \${response.status}\`);
  }
  
  const repos = await response.json();
  
  return repos
    .filter(repo => !repo.fork && !repo.private)
    .map(repo => ({
      name: repo.name,
      description: repo.description,
      url: repo.html_url,
      stars: repo.stargazers_count,
      updated: repo.updated_at,
    }));
}`,
  `import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import App from './App';
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import Contact from './pages/Contact';
import './index.css';

const container = document.getElementById('root');
const root = createRoot(container);

root.render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="projects" element={<Projects />} />
        <Route path="contact" element={<Contact />} />
      </Route>
    </Routes>
  </BrowserRouter>
);`,
];

// Подсветка синтаксиса
function highlightCode(code) {
  const keywords = [
    'const', 'let', 'var', 'function', 'return', 'async', 'await',
    'export', 'default', 'from', 'import', 'if', 'else', 'true', 'false',
  ];
  const parts = [];
  const regex = /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`|\b(?:\w+)\b|[{}()\[\]]|.)/g;
  let match;
  while ((match = regex.exec(code)) !== null) {
    const token = match[0];
    if (keywords.includes(token)) {
      parts.push(<span key={match.index} className="bv-code-keyword">{token}</span>);
    } else if (/^["'`]/.test(token)) {
      parts.push(<span key={match.index} className="bv-code-string">{token}</span>);
    } else if (/[{}()\[\]]/.test(token)) {
      parts.push(<span key={match.index} className="bv-code-bracket">{token}</span>);
    } else {
      parts.push(<span key={match.index}>{token}</span>);
    }
  }
  return parts;
}

// Печатающийся код (сразу с цветами)
function TypewriterText({ restart }) {
  const [currentSnippet, setCurrentSnippet] = useState(() => getRandomSnippet());
  const [displayedText, setDisplayedText] = useState('');
  const [index, setIndex] = useState(0);
  const [finished, setFinished] = useState(false);
  const containerRef = useRef(null);

  function getRandomSnippet() {
    return codeSnippets[Math.floor(Math.random() * codeSnippets.length)];
  }

  // Сброс при клике по логотипу
  useEffect(() => {
    setDisplayedText('');
    setIndex(0);
    setFinished(false);
    setCurrentSnippet(getRandomSnippet());
  }, [restart]);

  // Печать символов
  useEffect(() => {
    if (index < currentSnippet.length) {
      const timeout = setTimeout(() => {
        setDisplayedText(prev => prev + currentSnippet[index]);
        setIndex(prev => prev + 1);
      }, 20);
      return () => clearTimeout(timeout);
    } else {
      setFinished(true);
    }
  }, [index, currentSnippet]);

  // Автоперезапуск через 3 секунды после завершения
  useEffect(() => {
    if (finished) {
      const timeout = setTimeout(() => {
        setDisplayedText('');
        setIndex(0);
        setFinished(false);
        setCurrentSnippet(getRandomSnippet());
      }, 3000);
      return () => clearTimeout(timeout);
    }
  }, [finished]);

  // Если контейнер переполнен — останавливаем печать
  useEffect(() => {
    if (containerRef.current) {
      const el = containerRef.current;
      if (el.scrollHeight > el.clientHeight) {
        setFinished(true);
      }
    }
  }, [displayedText]);

  // ВСЕГДА показываем подсвеченный текст + курсор, если не завершено
  const highlighted = highlightCode(displayedText);

  return (
    <pre className="bv-code-text">
      <div ref={containerRef} className="bv-code-scroll">
        {highlighted}
        {!finished && <span className="bv-cursor">|</span>}
      </div>
    </pre>
  );
}

// Основной компонент Hero
export default function Hero() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const stack = ['React', 'JS/TS', 'CSS/SCSS', 'Git', 'AI + Copilot'];

  // AI-чат
  const [showChat, setShowChat] = useState(false);
  const [messages, setMessages] = useState([
    {
      text: 'Привет! Я AI-ассистент Георгия. Могу рассказать о навыках, проектах или помочь с контактом.',
      isBot: true,
    },
  ]);
  const [input, setInput] = useState('');

  const responses = {
    привет: 'Привет! Чем могу помочь?',
    навыки:
      'Георгий знает HTML, CSS, JavaScript, React, Git, REST API, Figma, а также активно использует AI‑инструменты: Claude, ChatGPT, Copilot.',
    проекты: 'Сейчас в портфолио три пет‑проекта. Они в разработке, скоро появятся на GitHub.',
    контакты: 'Email: j430431@mail.ru, Telegram: @georgiy_dev',
    default: 'Спросите о навыках, проектах или контактах. Или просто напишите "привет"!',
  };

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = { text: input, isBot: false };
    setMessages(prev => [...prev, userMsg]);

    const lower = input.toLowerCase();
    let botText = responses.default;
    if (lower.includes('привет') || lower.includes('здравствуй')) botText = responses.привет;
    else if (lower.includes('навык') || lower.includes('умее')) botText = responses.навыки;
    else if (lower.includes('проект') || lower.includes('работ')) botText = responses.проекты;
    else if (lower.includes('контакт') || lower.includes('связ') || lower.includes('email'))
      botText = responses.контакты;

    setTimeout(() => {
      setMessages(prev => [...prev, { text: botText, isBot: true }]);
    }, 500);
    setInput('');
  };

  const [restartTyping, setRestartTyping] = useState(false);
  const handleLogoClick = () => setRestartTyping(prev => !prev);

  return (
    <div className="bv-hero">
      <div className="bv-container bv-hero-grid">
        <div className="bv-hero-left">
          <div className="bv-tag-pill">
            <div className="bv-tag-dot"></div>
            начинающий специалист
          </div>
          <h1>
            Я СОЗДАЮ<br />
            <span className="bv-outline">ПРОДУКТ</span><br />
            ДЛЯ <span className="bv-red">ВЕБА.</span>
          </h1>
          <p className="bv-hero-desc">
            Привет! Меня зовут Георгий — начинающий фронтенд-разработчик. Каждый день учусь,
            верстаю, пишу на React. Ищу команду или стажировку, где смогу расти и приносить пользу.
            AI — моя суперсила.
          </p>

          <div className="bv-hero-ai-inline" onClick={() => setShowChat(true)}>
            <i className="ti ti-robot"></i>
            <span>Спроси AI</span>
          </div>

          <div className="bv-hero-cta">
            <button className="bv-btn-fill" onClick={() => scrollTo('work')}>
              <i className="ti ti-arrow-down"></i>Мои проекты
            </button>
            <button className="bv-btn-bare" onClick={() => scrollTo('contact')}>
              <i className="ti ti-message"></i>Написать мне
            </button>
          </div>

          <div className="bv-hero-logo" onClick={handleLogoClick}>
            <svg viewBox="0 0 200 200" width="160" height="160">
              <circle cx="100" cy="100" r="90" fill="none" stroke="#e84545" strokeWidth="2" opacity="0.3" />
              <circle cx="100" cy="100" r="80" fill="none" stroke="#0e0e0e" strokeWidth="1" opacity="0.15" />
              <text x="100" y="115" textAnchor="middle" fontFamily="'JetBrains Mono', monospace" fontSize="90" fontWeight="700" fill="#0e0e0e" opacity="0.08" letterSpacing="-4">G</text>
              <text x="100" y="135" textAnchor="middle" fontFamily="'JetBrains Mono', monospace" fontSize="20" fontWeight="500" fill="#e84545" opacity="0.5" letterSpacing="6">DEV</text>
            </svg>
          </div>

          <div className="bv-hero-code">
            <div className="bv-hero-code-window">
              <div className="bv-code-header">
                <span className="bv-code-dot red"></span>
                <span className="bv-code-dot yellow"></span>
                <span className="bv-code-dot green"></span>
                <span className="bv-code-title">code.jsx</span>
              </div>
              <div className="bv-code-content">
                <TypewriterText restart={restartTyping} />
              </div>
            </div>
          </div>
        </div>

        <div className="bv-hero-right">
          <div className="bv-hero-right-top">
            <div className="bv-avatar-block">
              <div className="bv-avatar"><i className="ti ti-user"></i></div>
              <div className="bv-avatar-name">Георгий</div>
              <div className="bv-avatar-sub">junior_frontend</div>
            </div>
            <div className="bv-mini-stats">
              <div className="bv-mini-divider"></div>
              <div className="bv-mini-stat">
                <div className="bv-mini-stat-lbl">опыт</div>
                <div className="bv-mini-stat-num">5мес</div>
              </div>
              <div className="bv-mini-divider"></div>
              <div className="bv-mini-stat">
                <div className="bv-mini-stat-lbl">проектов</div>
                <div className="bv-mini-stat-num">3</div>
              </div>
              <div className="bv-mini-divider"></div>
              <div className="bv-mini-stat">
                <div className="bv-mini-stat-lbl">навыков</div>
                <div className="bv-mini-stat-num">9</div>
              </div>
            </div>
          </div>
          <div className="bv-hero-right-bottom">
            <div className="bv-stack-label">// текущий стек</div>
            <div className="bv-stack-tags">
              {stack.map(tech => (
                <span key={tech} className={`bv-stack-tag ${tech === 'AI + Copilot' ? 'bv-stack-tag-ai' : ''}`}>
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {showChat && (
        <div className="bv-modal-overlay" onClick={e => e.target.className === 'bv-modal-overlay' && setShowChat(false)}>
          <div className="bv-modal-content">
            <button className="bv-modal-close" onClick={() => setShowChat(false)}>
              <i className="ti ti-x"></i>
            </button>
            <div className="bv-ai-chat-inline">
              <div className="bv-ai-chat-header">
                <i className="ti ti-robot"></i> AI-помощник
              </div>
              <div className="bv-ai-messages">
                {messages.map((m, i) => (
                  <div key={i} className={`bv-ai-msg ${m.isBot ? 'bot' : 'user'}`}>{m.text}</div>
                ))}
              </div>
              <div className="bv-ai-input-area">
                <input type="text" placeholder="Спроси..." value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleSend()} />
                <button onClick={handleSend}><i className="ti ti-send"></i></button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}