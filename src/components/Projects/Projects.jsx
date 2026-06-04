// Projects.jsx
import { useState } from 'react';
import './Projects.css';

const cards = [
  { icon: 'ti ti-layout-dashboard', num: 'pet_01', status: 'скоро · React app' },
  { icon: 'ti ti-brand-vercel', num: 'pet_02', status: 'в разработке' },
  { icon: 'ti ti-api-app', num: 'pet_03', status: 'coming soon' },
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  const closeModal = () => setSelectedProject(null);

  return (
    <div className="bv-projects" id="work">
      <div className="bv-container bv-section-grid">
        <div className="bv-projects-label-col">
          <div className="bv-section-tag">проекты</div>
          <div className="bv-section-num">03</div>
        </div>
        <div className="bv-projects-content">
          <div className="bv-proj-grid">
            {cards.map((c) => (
              <div
                className="bv-pcard"
                key={c.num}
                onClick={() => setSelectedProject(c)}
                style={{ cursor: 'pointer' }}
              >
                <div className="bv-pcard-top">
                  <i className={c.icon}></i>
                  <div className="bv-pcard-top-num">{c.num}</div>
                </div>
                <div className="bv-pcard-body">
                  <div className="bv-ph" style={{ width: '80%' }}></div>
                  <div className="bv-ph s"></div>
                  <div className="bv-ph" style={{ width: '70%' }}></div>
                  <div className="bv-ph-row">
                    <div className="bv-ph-pill"></div>
                    <div className="bv-ph-pill"></div>
                  </div>
                </div>
                <div className="bv-pcard-foot">
                  <div className="bv-soon">
                    <div className="bv-soon-dot"></div>
                    {c.status}
                  </div>
                  <i className="ti ti-arrow-up-right" style={{ fontSize: 13, color: '#ddd' }}></i>
                </div>
              </div>
            ))}
          </div>
          <div className="bv-gh-hint">
            ⚡ портфолио наполняется — каждый проект будет выложен на GitHub
          </div>
        </div>
      </div>

      {selectedProject && (
        <div
          className="bv-modal-overlay"
          onClick={(e) => e.target.className === 'bv-modal-overlay' && closeModal()}
        >
          <div className="bv-modal-content bv-project-modal">
            <button className="bv-modal-close" onClick={closeModal}>
              <i className="ti ti-x"></i>
            </button>
            <div className="bv-project-modal-icon">
              <i className={selectedProject.icon}></i>
            </div>
            <h3 className="bv-modal-title">{selectedProject.num}</h3>
            <p className="bv-modal-desc">
              Этот проект пока находится в разработке.<br />
              Скоро здесь появится подробное описание, технологии и ссылка на GitHub.
            </p>
            <div className="bv-modal-status">
              <div className="bv-soon-dot"></div> {selectedProject.status}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}