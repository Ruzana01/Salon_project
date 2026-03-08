import BookingModal from '../components/BookingModal';
import React, { useEffect, useState } from 'react';
import MasterCard from '../components/MasterCard';
import './Home.css';

const Home = () => {
  const [masters, setMasters] = useState([]);
  const [loading, setLoading] = useState(true);

  // Новый стейт для модалки
  const [selectedMaster, setSelectedMaster] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetch('/api/data.json') // файл data.json должен быть в public
      .then(response => response.json())
      .then(data => {
        setMasters(data.masters);
        setLoading(false);
      })
      .catch(error => {
        console.error('Ошибка загрузки:', error);
        setLoading(false);
      });
  }, []);

  // Открыть модалку при нажатии на кнопку
  const handleBook = (master) => {
    setSelectedMaster(master);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedMaster(null);
  };

  if (loading) return <div className="content loading">Загрузка...</div>;

  return (
    <div className="content">
      <div className="section-title">Наши мастера</div>
      <div className="section-sub">Команда профессионалов с многолетним опытом</div>

      {masters.map(master => (
        <MasterCard key={master.id} master={master} onBook={handleBook} />
      ))}

      {/* Модальное окно */}
      {showModal && <BookingModal show={showModal} master={selectedMaster} onClose={closeModal} />}
    </div>
  );
};

export default Home;