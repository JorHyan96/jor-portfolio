import { useState, useEffect, useCallback } from 'react';
import './Skills.css';

const frontend = ['HTML', 'CSS/SCSS', 'JavaScript ES6+', 'React (hooks, router)'];
const tools = ['Git & GitHub', 'REST API (fetch/axios)', 'Figma → верстка', 'CLI, npm'];
const ai = ['Claude AI', 'ChatGPT', 'Cursor IDE', 'GitHub Copilot', 'Prompt Engineering'];

const descriptions = {
  'HTML': 'Язык разметки, основа любой веб‑страницы. Строю семантическую структуру, доступную для скринридеров и поисковиков.',
  'CSS/SCSS': 'Стилизую интерфейсы: Flexbox, Grid, анимации, адаптив. SCSS помогает писать чистые и масштабируемые стили.',
  'JavaScript ES6+': 'Современный JS со стрелочными функциями, деструктуризацией, async/await. Оживляю интерфейсы и работаю с API.',
  'React (hooks, router)': 'Библиотека для построения UI. Функциональные компоненты, хуки (useState, useEffect), React Router.',
  'Git & GitHub': 'Система контроля версий. Веду историю изменений, ветки, pull requests, выкладываю проекты на GitHub.',
  'REST API (fetch/axios)': 'Получаю и отправляю данные на сервер через HTTP-запросы. Использую fetch и axios.',
  'Figma → верстка': 'Переношу макеты из Figma в код: отступы, цвета, типографика, адаптив — всё один в один.',
  'CLI, npm': 'Командная строка и менеджер пакетов. Устанавливаю зависимости, запускаю скрипты, работаю с терминалом.',
  'Claude AI': 'ИИ-ассистент от Anthropic. Помогает писать код, объяснять концепции и ускорять отладку.',
  'ChatGPT': 'Модель OpenAI для генерации идей, рефакторинга, проверки кода и изучения технологий.',
  'Cursor IDE': 'Редактор кода на базе VS Code со встроенным AI для быстрой разработки.',
  'GitHub Copilot': 'AI-ассистент прямо в редакторе, предлагает целые блоки кода.',
  'Prompt Engineering': 'Правильно формулирую запросы к AI, чтобы получать точные и полезные ответы.',
};

export default function Skills() {
  const [selectedSkill, setSelectedSkill] = useState(null);

  const closeModal = useCallback(() => setSelectedSkill(null), []);

  // Закрытие по Escape
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeModal();
    };
    if (selectedSkill) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedSkill, closeModal]);

  const handleBackdropClick = (e) => {
    if (e.target.className === 'bv-modal-overlay') closeModal();
  };

  return (
    <div className="bv-skills bv-fade-section "  id="skills">
      <div className="bv-container bv-section-grid">
        <div className="bv-skills-label-col">
          <div className="bv-section-tag">навыки</div>
          <div className="bv-section-num">02</div>
        </div>
        <div className="bv-skills-content">
          <div>
            <div className="bv-skill-group-title">// frontend (база + фреймворк)</div>
            <div className="bv-tags">
              {frontend.map((s) => (
                <div
                  className="bv-tag"
                  key={s}
                  onClick={() => setSelectedSkill(s)}
                  style={{ cursor: 'pointer' }}
                >
                  <i className="ti ti-brand-html5"></i> {s}
                </div>
              ))}
            </div>
          </div>
          <div>
            <div className="bv-skill-group-title">// инструменты разработчика</div>
            <div className="bv-tags">
              {tools.map((t) => (
                <div
                  className="bv-tag"
                  key={t}
                  onClick={() => setSelectedSkill(t)}
                  style={{ cursor: 'pointer' }}
                >
                  <i className="ti ti-wrench"></i> {t}
                </div>
              ))}
            </div>
          </div>
          <div>
            <div className="bv-skill-group-title">
              // AI — суперсила начинающего разработчика
            </div>
            <div className="bv-tags">
              {ai.map((a) => (
                <div
                  className="bv-tag bv-tag-ai"
                  key={a}
                  onClick={() => setSelectedSkill(a)}
                  style={{ cursor: 'pointer' }}
                >
                  <i className="ti ti-robot"></i> {a}
                </div>
              ))}
            </div>
            <p className="bv-ai-note">
              // AI ускоряет обучение и помогает решать реальные задачи
            </p>
          </div>
        </div>
      </div>

      {/* Модальное окно */}
      {selectedSkill && (
        <div className="bv-modal-overlay" onClick={handleBackdropClick}>
          <div className="bv-modal-content">
            <button className="bv-modal-close" onClick={closeModal}>
              <i className="ti ti-x"></i>
            </button>
            <h3 className="bv-modal-title">{selectedSkill}</h3>
            <p className="bv-modal-desc">
              {descriptions[selectedSkill] || 'Описание скоро появится.'}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}