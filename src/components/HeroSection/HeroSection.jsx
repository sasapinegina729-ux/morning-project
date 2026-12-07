import './HeroSection.css';

export default function HeroSection() {
  return (
    <section className="hero container">
      <div className="hero__left">
        <div className="hero__square">
          <span className="hero__number">01</span>
          <span className="hero__square-text">ОТКРЫВАЙТЕ</span>
        </div>
      </div>
      <div className="hero__right">
        <span className="hero__label">ИДЕИ И ВОЗМОЖНОСТИ</span>
        <h1 className="hero__title">
          Новый взгляд<br />на привычные вещи
        </h1>
        <p className="hero__subtitle">
          Откройте новые направления и познакомьтесь с тем, что мы подготовили для вас.
        </p>
        <div className="hero__actions">
          <button className="btn-blue">Подробнее</button>
          <div className="color-circles">
            <div className="circle circle--blue"></div>
            <div className="circle circle--terracotta"></div>
          </div>
        </div>
      </div>
    </section>
  );
}