import './FeatureCards.css';

const cards = [
  { id: '01', title: 'Идея' },
  { id: '02', title: 'Подход' },
  { id: '03', title: 'Результат' },
];

export default function FeatureCards() {
  return (
    <div className="features container">
      {cards.map((card) => (
        <div key={card.id} className="feature-card">
          <span className="feature-id">{card.id}</span>
          <span className="feature-title">{card.title}</span>
        </div>
      ))}
    </div>
  );
}