export default function Placeholder({ title }) {
  return (
    <div className="container" style={{ padding: '80px 24px', textAlign: 'center' }}>
      <h2 style={{ fontSize: '36px', marginBottom: '16px' }}>{title}</h2>
      <p style={{ color: '#6b6b6b' }}>Раздел в разработке. Скоро здесь появится контент.</p>
    </div>
  );
}