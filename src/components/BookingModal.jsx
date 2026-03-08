import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addAppointment } from '../features/appointments/appointmentsSlice';
import './BookingModal.css';

const timeSlots = [
  '10:00', '11:00', '12:00', '13:00',
  '14:00', '15:00', '16:00', '17:00', '18:00'
];

const BookingModal = ({ show, master, onClose }) => {
  const dispatch = useDispatch();
  const appointments = useSelector(state => state.appointments.items);

  const [formData, setFormData] = useState({
    service: master?.service || '',
    master: master?.name || '',
    masterId: master?.id || null,
    date: '',
    time: '',
    clientName: '',
    phone: ''
  });

  const [success, setSuccess] = useState(false);

  // Обновляем мастер при смене
  useEffect(() => {
  if (master) {
    setFormData({
      service: master.service || '',
      master: master.name || '',
      masterId: master.id || null,
      date: '',
      time: '',
      clientName: '',
      phone: ''
    });
  }
}, [master]); // теперь при каждом открытии с новым мастером форма будет чистой

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { clientName, phone, date, time } = formData;
    if (!clientName || !phone || !date || !time) {
      alert('Пожалуйста, заполните все поля');
      return;
    }

    // Проверка: не занято ли выбранное время у этого мастера
    const isTaken = appointments.some(
      a => a.masterId === master.id && a.date === date && a.time === time
    );
    if (isTaken) {
      alert('Это время уже занято. Пожалуйста, выберите другое.');
      return;
    }
    const validatePhoneNumber = (phone) => {
    // Удаляем все кроме цифр и плюса
    const cleaned = phone.replace(/[^\d+]/g, '');
    // Кыргызстанский номер: +996 и ровно 9 цифр после
    return /^\+996\d{9}$/.test(cleaned);
    };

    dispatch(addAppointment({ ...formData, id: Date.now().toString() }));
    setSuccess(true);

    setTimeout(() => {
      setSuccess(false);
      onClose();
      setFormData({
        service: master?.service || '',
        master: master?.name || '',
        masterId: master?.id || null,
        date: '',
        time: '',
        clientName: '',
        phone: ''
      });
    }, 1500);
  };

  if (!show) return null;

  // Время, которое уже занято для выбранной даты и мастера
  const bookedTimes = appointments
    .filter(a => a.masterId === master?.id && a.date === formData.date)
    .map(a => a.time);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <h3>Запись к мастеру</h3>

        {success && <div className="success-message">✓ Вы успешно записаны!</div>}

        {!success && (
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Мастер</label>
              <input type="text" name="master" value={formData.master} className="form-control" readOnly />
            </div>

            <div className="form-group">
              <label>Процедура</label>
              <input type="text" name="service" value={formData.service} className="form-control" readOnly />
            </div>

            <div className="form-group">
              <label>Выберите дату</label>
              <input type="date" name="date" className="form-control" value={formData.date} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label>Выберите время</label>
              <select name="time" className="form-control" value={formData.time} onChange={handleChange} required>
                <option value="">-- Выберите время --</option>
                {timeSlots.map(slot => (
                  <option key={slot} value={slot} disabled={bookedTimes.includes(slot)}>
                    {slot} {bookedTimes.includes(slot) ? '(занято)' : ''}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Ваше имя</label>
              <input type="text" name="clientName" className="form-control" placeholder="Имя" value={formData.clientName} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label>Телефон</label>
              <input type="tel" name="phone" className="form-control" placeholder="+996 (___) ___-___" value={formData.phone} onChange={handleChange} required />
            </div>

            <div className="modal-actions">
              <button type="button" className="btn btn-cancel" onClick={onClose}>Отмена</button>
              <button type="submit" className="btn">Готово</button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default BookingModal;