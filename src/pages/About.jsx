import { useEffect } from 'react';

const COMPANY_PILLARS = [
  {
    name: 'Precision Incubation',
    detail:
      'Climate-controlled hatchers monitor temperature, airflow, and humidity around the clock for strong hatch rates.',
  },
  {
    name: 'Healthy Breeding Flocks',
    detail:
      'We partner with local pasture-raised flocks to supply clean, fertile hatching eggs.',
  },
  {
    name: 'Hatching Guidance',
    detail:
      'We support backyard keepers and small farms with candling charts, lockdown tips, and brooder advice.',
  },
  {
    name: 'Sustainable Hatchery',
    detail:
      'Energy-efficient incubators and recyclable egg trays keep our hatchery footprint light.',
  },
];

export default function About() {
  useEffect(() => {
    document.title = 'About | Golden Shell Hatchery';
  }, []);

  return (
    <section className="page about-page">
      <h1>About Golden Shell Hatchery</h1>
      <p className="subtitle">
        Golden Shell Hatchery is an egg-hatching company dedicated to healthy
        incubation, fertile hatching eggs, and supporting both local farms and
        backyard poultry keepers.
      </p>

      <div className="about-card">
        <h2>What We Do</h2>
        <ul className="fundamentals-list">
          {COMPANY_PILLARS.map((pillar) => (
            <li key={pillar.name}>
              <strong>{pillar.name}:</strong> {pillar.detail}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
