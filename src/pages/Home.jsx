import { useState, useEffect } from 'react';
import HatchCard from '../components/HatchCard.jsx';

const INITIAL_ITEMS = [
  {
    id: 1,
    title: 'Chicken Egg Incubation',
    category: 'Species',
    description:
      'Takes about 21 days at 37.5°C (99.5°F) with regular egg turning until day 18.',
    likes: 6,
  },
  {
    id: 2,
    title: 'Candling Eggs',
    category: 'Care',
    description:
      'Shining a bright light through the shell around day 7 lets you check healthy embryo development.',
    likes: 4,
  },
  {
    id: 3,
    title: 'Humidity & Lockdown',
    category: 'Incubation',
    description:
      'During the final 3 days, stop turning eggs and raise humidity to 65–70% so chicks can pip safely.',
    likes: 8,
  },
  {
    id: 4,
    title: 'Duck Egg Hatching',
    category: 'Species',
    description:
      'Most duck eggs need 28 days of incubation and slightly higher humidity than chicken eggs.',
    likes: 3,
  },
];

export default function Home() {
  const [items, setItems] = useState(INITIAL_ITEMS);

  useEffect(() => {
    document.title = 'Home | Golden Shell Hatchery';
  }, []);

  const handleLike = (id) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, likes: item.likes + 1 } : item
      )
    );
  };

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <h1>Egg &amp; Hatching Guide</h1>
          <p className="subtitle">
            Explore incubation essentials, species timelines, and egg care tips.
          </p>
        </div>
      </div>

      <div className="card-grid">
        {items.map((item) => (
          <HatchCard key={item.id} item={item} onLike={handleLike} />
        ))}
      </div>
    </section>
  );
}
