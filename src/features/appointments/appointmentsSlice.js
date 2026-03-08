// src/features/appointments/appointmentsSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [
    // 👇 ЗАНЯТЫЕ СЛОТЫ ДЛЯ АЙДАЙ (id: 1) - Маникюр
    {
      id: '1',
      service: 'Маникюр',
      master: 'Казакова Айдай',
      masterId: 1,
      date: '2026-03-10',
      time: '10:00',
      clientName: 'Мария',
      phone: '+996555111222'
    },
    {
      id: '2',
      service: 'Маникюр',
      master: 'Казакова Айдай',
      masterId: 1,
      date: '2026-03-10',
      time: '11:00',
      clientName: 'Анна',
      phone: '+996555111223'
    },
    {
      id: '3',
      service: 'Маникюр',
      master: 'Казакова Айдай',
      masterId: 1,
      date: '2026-03-10',
      time: '14:00',
      clientName: 'Елена',
      phone: '+996555111224'
    },
    {
      id: '4',
      service: 'Маникюр',
      master: 'Казакова Айдай',
      masterId: 1,
      date: '2026-03-11',
      time: '15:00',
      clientName: 'Ольга',
      phone: '+996555111225'
    },
    {
      id: '5',
      service: 'Маникюр',
      master: 'Казакова Айдай',
      masterId: 1,
      date: '2026-03-11',
      time: '16:00',
      clientName: 'Татьяна',
      phone: '+996555111226'
    },
    {
      id: '6',
      service: 'Маникюр',
      master: 'Казакова Айдай',
      masterId: 1,
      date: '2026-03-12',
      time: '12:00',
      clientName: 'Светлана',
      phone: '+996555111227'
    },

    // 👇 ЗАНЯТЫЕ СЛОТЫ ДЛЯ ЕКАТЕРИНЫ (id: 2) - Визажист
    {
      id: '7',
      service: 'Визажист',
      master: 'Екатерина Смирнова',
      masterId: 2,
      date: '2026-03-10',
      time: '10:00',
      clientName: 'Юлия',
      phone: '+996555222111'
    },
    {
      id: '8',
      service: 'Визажист',
      master: 'Екатерина Смирнова',
      masterId: 2,
      date: '2026-03-10',
      time: '12:00',
      clientName: 'Наталья',
      phone: '+996555222112'
    },
    {
      id: '9',
      service: 'Визажист',
      master: 'Екатерина Смирнова',
      masterId: 2,
      date: '2026-03-10',
      time: '15:00',
      clientName: 'Ирина',
      phone: '+996555222113'
    },
    {
      id: '10',
      service: 'Визажист',
      master: 'Екатерина Смирнова',
      masterId: 2,
      date: '2026-03-11',
      time: '11:00',
      clientName: 'Дарья',
      phone: '+996555222114'
    },
    {
      id: '11',
      service: 'Визажист',
      master: 'Екатерина Смирнова',
      masterId: 2,
      date: '2026-03-11',
      time: '14:00',
      clientName: 'Ксения',
      phone: '+996555222115'
    },
    {
      id: '12',
      service: 'Визажист',
      master: 'Екатерина Смирнова',
      masterId: 2,
      date: '2026-03-12',
      time: '13:00',
      clientName: 'Полина',
      phone: '+996555222116'
    },

    // 👇 ЗАНЯТЫЕ СЛОТЫ ДЛЯ МАРИИ (id: 3) - LashMaker
    {
      id: '13',
      service: 'LashMaker',
      master: 'Мария Иванова',
      masterId: 3,
      date: '2026-03-10',
      time: '11:00',
      clientName: 'Алина',
      phone: '+996555333111'
    },
    {
      id: '14',
      service: 'LashMaker',
      master: 'Мария Иванова',
      masterId: 3,
      date: '2026-03-10',
      time: '13:00',
      clientName: 'Валерия',
      phone: '+996555333112'
    },
    {
      id: '15',
      service: 'LashMaker',
      master: 'Мария Иванова',
      masterId: 3,
      date: '2026-03-10',
      time: '16:00',
      clientName: 'Виктория',
      phone: '+996555333113'
    },
    {
      id: '16',
      service: 'LashMaker',
      master: 'Мария Иванова',
      masterId: 3,
      date: '2026-03-11',
      time: '10:00',
      clientName: 'Анастасия',
      phone: '+996555333114'
    },
    {
      id: '17',
      service: 'LashMaker',
      master: 'Мария Иванова',
      masterId: 3,
      date: '2026-03-11',
      time: '14:00',
      clientName: 'Евгения',
      phone: '+996555333115'
    },
    {
      id: '18',
      service: 'LashMaker',
      master: 'Мария Иванова',
      masterId: 3,
      date: '2026-03-12',
      time: '15:00',
      clientName: 'София',
      phone: '+996555333116'
    },
    {
      id: '19',
      service: 'LashMaker',
      master: 'Мария Иванова',
      masterId: 3,
      date: '2026-03-12',
      time: '17:00',
      clientName: 'Милана',
      phone: '+996555333117'
    }
  ],
  loading: false,
  error: null
};

const appointmentsSlice = createSlice({
  name: 'appointments',
  initialState,
  reducers: {
    addAppointment: (state, action) => {
      state.items.push(action.payload);
    },
    removeAppointment: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload);
    },
    clearAppointments: (state) => {
      state.items = [];
    }
  }
});

export const { addAppointment, removeAppointment, clearAppointments } = appointmentsSlice.actions;
export default appointmentsSlice.reducer;