import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeAppointment } from '../features/appointments/appointmentsSlice';
import './MyAppointments.css';

const MyAppointments = () => {
  const appointments = useSelector(state => state.appointments.items);
  const dispatch = useDispatch();

  return (
    <div className="content">
      <div className="section-title">Мои записи</div>
      <div className="section-sub">Здесь отображаются все ваши записи на процедуры</div>

      {appointments.length === 0 ? (
        <p className="empty-state">У вас пока нет записей</p>
      ) : (
        appointments.map(appointment => (
          <div key={appointment.id} className="record-item">
            <div className="service-name">{appointment.service}</div>
            <div className="master-small">{appointment.master}</div>
            <div className="datetime">{appointment.date} {appointment.time}</div>
            <div className="phone">Телефон: {appointment.phone}</div>
            <button
              className="btn"
              style={{ marginTop: '10px', background: '#d32f2f' }}
              onClick={() => dispatch(removeAppointment(appointment.id))}
            >
              Удалить
            </button>
          </div>
        ))
      )}
    </div>
  );
};

export default MyAppointments;