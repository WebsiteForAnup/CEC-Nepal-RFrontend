import { useState } from 'react';
import { Link } from 'react-router-dom';
import styles from './SiteHeader.module.css';

const categories = {
  Services: [
    {
      title: 'Feasibility Studies',
      description: 'Assess project viability before construction.',
      image: '/images/services/feasibility.jpg',
      to: '/service/feasibility-studies',
    },
    {
      title: 'Detail Engineering Design',
      description: 'Develop construction-ready designs and drawings.',
      image: '/images/services/detail-engineering.jpg',
      to: '/service/detail-engineering-design',
    },
  ],
  Projects: [
    {
      title: 'Seti Khola Hydropower Project',
      description: '22 MW hydropower project.',
      image: '/images/gallery/projects/seti-khola-hydro.jpg',
      to: '/project/seti-khola-hydropower-project',
    },
    {
      title: 'Kabeli-B HEP',
      description: '25 MW hydropower project in eastern Nepal.',
      image:
        '/images/data/cecnepal.com.np_wp-content_uploads_2023_10_CEC-studies-Project-1024x726.jpg_649bbdfd.jpeg',
      to: '/project/kabeli-b-hep',
    },
  ],
};

const categoryNames = ['Services', 'Projects'] as const;
type Category = (typeof categoryNames)[number];

export default function DemoMegaMenu({ onClose }: { onClose: () => void }) {
  const [category, setCategory] = useState<Category>('Services');

  return (
    <>
      <div className={'cec-container ' + styles.demoLayout}>
        <div className={styles.demoCategories} role="group" aria-label="Demo categories">
          {categoryNames.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={category === name}
              aria-controls="cec-demo-cards"
              onClick={() => setCategory(name)}
            >
              {name}
            </button>
          ))}
          <button type="button" onClick={onClose} aria-label="Close navigation panel">
            Close ×
          </button>
        </div>
        <ul id="cec-demo-cards" className={styles.demoCards} aria-label={category}>
          {categories[category].map(({ title, description, image, to }) => (
            <li key={to}>
              <Link to={to}>
                <img src={image} alt="" />
                <span>
                  <strong>{title}</strong>
                  <small>{description}</small>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className={styles.demoMobile}>
        {categoryNames.map((name) => (
          <details key={name} name="cec-demo-category">
            <summary>{name}</summary>
            <ul>
              {categories[name].map(({ title, to }) => (
                <li key={to}>
                  <Link to={to}>{title}</Link>
                </li>
              ))}
            </ul>
          </details>
        ))}
      </div>
    </>
  );
}
