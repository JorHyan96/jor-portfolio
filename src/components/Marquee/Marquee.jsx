import { useState, useEffect, useCallback } from 'react';
import './Marquee.css';

const items = [
  'HTML5', 'CSS3', 'JavaScript', 'React', 'AI Tools', 'Git', 'REST API', 'Figma',
  'HTML5', 'CSS3', 'JavaScript', 'React', 'AI Tools', 'Git', 'REST API', 'Figma',
];

const descriptions = {
  'HTML5': 'Стандартный язык разметки для создания веб‑страниц. Обеспечивает структуру и семантику.',
  'CSS3': 'Каскадные таблицы стилей. Отвечают за внешний вид: цвета, шрифты, расположение, анимации.',
  'JavaScript': 'Язык программирования, оживляющий интерфейсы. Добавляет интерактивность и работу с данными.',
  'React': 'Библиотека для построения пользовательских интерфейсов. Компонентный подход и виртуальный DOM.',
  'AI Tools': 'Инструменты искусственного интеллекта: Copilot, ChatGPT, Claude. Ускоряют разработку.',
  'Git': 'Система контроля версий. Позволяет отслеживать изменения, работать в команде и вести историю.',
  'REST API': 'Архитектурный стиль взаимодействия с сервером. Получение и отправка данных через HTTP.',
  'Figma': 'Графический редактор для дизайна интерфейсов. Макеты, прототипирование и совместная работа.',
};

export default function Marquee() {
  const [selected, setSelected] = useState(null);

  const closeModal = useCallback(() => setSelected(null), []);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') closeModal();
    };
    if (selected) window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selected, closeModal]);

  const handleBackdrop = (e) => {
    if (e.target.className === 'bv-modal-overlay') closeModal();
  };

  return (
    <>
      <div className="bv-strip">
        <div className="bv-strip-inner">
          {items.map((item, i) => (
            <span
              className="bv-strip-item"
              key={i}
              onClick={() => setSelected(item)}
              style={{ cursor: 'pointer' }}
              title={`Узнать про ${item}`}
            >
              <i className={`ti ti-brand-${item.toLowerCase()}`}></i> {item}
            </span>
          ))}
        </div>
      </div>

      {selected && (
        <div className="bv-modal-overlay" onClick={handleBackdrop}>
          <div className="bv-modal-content">
            <button className="bv-modal-close" onClick={closeModal}>
              <i className="ti ti-x"></i>
            </button>
            <h3 className="bv-modal-title">{selected}</h3>
            <p className="bv-modal-desc">
              {descriptions[selected] || 'Описание скоро появится.'}
            </p>
          </div>
        </div>
      )}
    </>
  );
}