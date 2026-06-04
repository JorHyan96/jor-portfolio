import './About.css';

const chips = [
  'Адаптивная вёрстка',
  'Чистый код',
  'Компонентный подход',
  'AI-assisted dev',
  'Git flow',
];

export default function About() {
  return (
    <div className="bv-about bv-fade-section" id="about">
      <div className="bv-container bv-section-grid">
        <div className="bv-about-label-col">
          <div className="bv-section-tag">about me</div>
          <div className="bv-section-num">01</div>
        </div>
        <div className="bv-about-content">
          <p className="bv-about-text">
            Меня зовут <strong>Георгий</strong>, и я делаю первые уверенные шаги в
            веб-разработке. Мой путь начался с живого интереса: как устроены
            интерфейсы, почему одни сайты удобны, а другие нет. Сейчас я активно
            изучаю React, современный CSS (flex/grid, адаптив) и каждый день
            практикуюсь. Люблю сложные задачи — именно на них я расту.
            <strong>
              Я новичок, но горю желанием создавать качественный код и учиться у
              опытных коллег.
            </strong>{' '}
            Использую AI как ускоритель разработки.
          </p>
          <div className="bv-about-chips">
            {chips.map((chip) => (
              <div className="bv-chip" key={chip}>
                {chip}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}