'use client';

import { useState } from 'react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths, startOfWeek, endOfWeek } from 'date-fns';
import { ChevronLeft, ChevronRight, Plus, Clock, X, Bell } from 'lucide-react';

interface Event {
  id: string;
  title: string;
  date: Date;
  time: string;
  category: 'class' | 'meeting' | 'personal';
  recurring?: 'daily' | 'weekly' | 'monthly' | 'none';
  reminder?: boolean;
}

const categoryColors = {
  class: 'bg-blue-500',
  meeting: 'bg-green-500',
  personal: 'bg-purple-500',
};

export default function SchedulePlanner() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [events, setEvents] = useState<Event[]>([
    {
      id: '1',
      title: 'Algebra Class',
      date: new Date(),
      time: '09:00',
      category: 'class',
      recurring: 'weekly',
      reminder: true,
    },
  ]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [view, setView] = useState<'month' | 'week' | 'day'>('month');

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const calendarStart = startOfWeek(monthStart);
  const calendarEnd = endOfWeek(monthEnd);
  const calendarDays = eachDayOfInterval({ start: calendarStart, end: calendarEnd });

  const addEvent = (event: Omit<Event, 'id'>) => {
    setEvents([...events, { ...event, id: Date.now().toString() }]);
    setShowAddModal(false);
  };

  const deleteEvent = (id: string) => {
    setEvents(events.filter(e => e.id !== id));
  };

  const getEventsForDate = (date: Date) => {
    return events.filter(event => isSameDay(event.date, date));
  };

  const getFreeTimeSlots = () => {
    const slots = [];
    const hours = Array.from({ length: 12 }, (_, i) => i + 8);
    
    for (const hour of hours) {
      const hasEvent = events.some(event => {
        const eventHour = parseInt(event.time.split(':')[0]);
        return eventHour === hour;
      });
      
      if (!hasEvent) {
        slots.push(`${hour}:00 - ${hour + 1}:00`);
      }
    }
    
    return slots;
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-4">
          <h2 className="text-2xl font-bold text-gray-800">Schedule Planner</h2>
          <div className="flex gap-2">
            <button
              onClick={() => setView('day')}
              className={`px-3 py-1 rounded ${view === 'day' ? 'bg-indigo-600 text-white' : 'bg-gray-200'}`}
            >
              Day
            </button>
            <button
              onClick={() => setView('week')}
              className={`px-3 py-1 rounded ${view === 'week' ? 'bg-indigo-600 text-white' : 'bg-gray-200'}`}
            >
              Week
            </button>
            <button
              onClick={() => setView('month')}
              className={`px-3 py-1 rounded ${view === 'month' ? 'bg-indigo-600 text-white' : 'bg-gray-200'}`}
            >
              Month
            </button>
          </div>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
        >
          <Plus size={20} />
          Add Event
        </button>
      </div>

      <div className="flex justify-between items-center mb-4">
        <button
          onClick={() => setCurrentDate(subMonths(currentDate, 1))}
          className="p-2 hover:bg-gray-100 rounded"
        >
          <ChevronLeft size={24} />
        </button>
        <h3 className="text-xl font-semibold">{format(currentDate, 'MMMM yyyy')}</h3>
        <button
          onClick={() => setCurrentDate(addMonths(currentDate, 1))}
          className="p-2 hover:bg-gray-100 rounded"
        >
          <ChevronRight size={24} />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-2 mb-4">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
          <div key={day} className="text-center font-semibold text-gray-600 py-2">
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-2">
        {calendarDays.map((day, idx) => {
          const dayEvents = getEventsForDate(day);
          const isCurrentMonth = isSameMonth(day, currentDate);
          const isToday = isSameDay(day, new Date());

          return (
            <div
              key={idx}
              onClick={() => {
                setSelectedDate(day);
                setShowAddModal(true);
              }}
              className={`min-h-24 p-2 border rounded-lg cursor-pointer hover:bg-gray-50 ${
                !isCurrentMonth ? 'bg-gray-100 text-gray-400' : ''
              } ${isToday ? 'border-indigo-600 border-2' : 'border-gray-200'}`}
            >
              <div className="font-semibold mb-1">{format(day, 'd')}</div>
              <div className="space-y-1">
                {dayEvents.map(event => (
                  <div
                    key={event.id}
                    className={`text-xs p-1 rounded text-white ${categoryColors[event.category]} flex items-center justify-between`}
                  >
                    <span className="truncate">{event.title}</span>
                    {event.reminder && <Bell size={10} />}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <h3 className="font-semibold text-gray-800 mb-2 flex items-center gap-2">
          <Clock size={20} />
          Available Time Slots Today
        </h3>
        <div className="flex flex-wrap gap-2">
          {getFreeTimeSlots().slice(0, 5).map((slot, idx) => (
            <span key={idx} className="bg-white px-3 py-1 rounded text-sm">
              {slot}
            </span>
          ))}
        </div>
      </div>

      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold">Add Event</h3>
              <button onClick={() => setShowAddModal(false)}>
                <X size={24} />
              </button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                addEvent({
                  title: formData.get('title') as string,
                  date: selectedDate || new Date(),
                  time: formData.get('time') as string,
                  category: formData.get('category') as 'class' | 'meeting' | 'personal',
                  recurring: formData.get('recurring') as 'daily' | 'weekly' | 'monthly' | 'none',
                  reminder: formData.get('reminder') === 'on',
                });
              }}
            >
              <div className="space-y-4">
                <input
                  name="title"
                  type="text"
                  placeholder="Event Title"
                  required
                  className="w-full px-3 py-2 border rounded"
                />
                <input
                  name="time"
                  type="time"
                  required
                  className="w-full px-3 py-2 border rounded"
                />
                <select name="category" className="w-full px-3 py-2 border rounded">
                  <option value="class">Class</option>
                  <option value="meeting">Meeting</option>
                  <option value="personal">Personal</option>
                </select>
                <select name="recurring" className="w-full px-3 py-2 border rounded">
                  <option value="none">No Repeat</option>
                  <option value="daily">Daily</option>
                  <option value="weekly">Weekly</option>
                  <option value="monthly">Monthly</option>
                </select>
                <label className="flex items-center gap-2">
                  <input type="checkbox" name="reminder" className="w-4 h-4" />
                  <span>Set Reminder</span>
                </label>
                <button
                  type="submit"
                  className="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700"
                >
                  Add Event
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
