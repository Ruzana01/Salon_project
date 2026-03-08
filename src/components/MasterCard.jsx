// src/components/MasterCard.jsx
import React from 'react';
import './MasterCard.css';

const MasterCard = ({ master, onBook }) => {
  // Функция для отображения звезд рейтинга
  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const emptyStars = 5 - fullStars;
    return '★'.repeat(fullStars) + '☆'.repeat(emptyStars);
  };

  // Функция открытия портфолио в новом окне
  const openPortfolio = () => {
    // Открывает portfolio.html?id=1 (где 1 - ID мастера)
    window.open(`/portfolio.html?master=${master.id}`, '_blank');
  };

  return (
    <div className="master-card">
      {/* Фото мастера */}
      <img src={master.image} alt={master.name} className="master-image" />

      {/* Имя и специализация */}
      <div className="master-name">{master.name}</div>
      <div className="master-spec">{master.speciality}</div>

      {/* Описание */}
      <div className="master-desc">{master.description}</div>

      {/* 👇 КНОПКА "ПОСМОТРЕТЬ РАБОТЫ МАСТЕРА" */}
      <button className="works-link" onClick={openPortfolio}>
        👁️ посмотреть работы мастера
      </button>

      {/* Опыт и рейтинг */}
      <div className="meta-row">
        <span>{master.experience} лет опыта</span>
        <span className="stars">
          {renderStars(master.rating)}
          <span className="rating-value">{master.rating}</span>
        </span>
      </div>

      {/* Кнопка записи */}
      <button className="btn" onClick={() => onBook(master)}>
        Записаться к мастеру
      </button>
    </div>
  );
};

export default MasterCard;