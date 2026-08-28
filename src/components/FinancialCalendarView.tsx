import React, { useState } from 'react';
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Clock,
  Plus,
  AlertCircle,
} from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import { CalendarEvent } from '../types';
import { formatCurrency, formatDate } from '../utils/formatters';

export const FinancialCalendarView: React.FC = () => {
  const {
    calendarEvents,
    toggleCalendarEventStatus,
    addCalendarEvent,
    currency,
    numberFormat,
  } = useFinance();

  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newAmount, setNewAmount] = useState<number>(5000);
  const [newType, setNewType] = useState<CalendarEvent['type']>('sip');
  const [newDate, setNewDate] = useState('2026-08-15');

  // Days in August 2026 (Starts on Saturday, 31 days)
  const daysInMonth = 31;
  const startDayOffset = 6; // Saturday (0=Sun, 1=Mon, ..., 6=Sat)

  const eventsByDate = calendarEvents.reduce((acc, ev) => {
    acc[ev.date] = acc[ev.date] || [];
    acc[ev.date].push(ev);
    return acc;
  }, {} as Record<string, CalendarEvent[]>);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle) return;
    addCalendarEvent({
      title: newTitle,
      amount: Number(newAmount),
      date: newDate,
      type: newType,
      status: 'pending',
    });
    setNewTitle('');
    setIsAdding(false);
  };

  const getEventBadgeClass = (type: CalendarEvent['type']) => {
    switch (type) {
      case 'salary':
        return 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300';
      case 'sip':
        return 'bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300';
      case 'emi':
      case 'bill':
        return 'bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300';
      default:
        return 'bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300';
    }
  };

  return (
    <div className="space-y-6">
      {/* 1. Header Hero */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-800 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
              Cash Flow Schedule
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-1">
              August 2026 Financial Calendar
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Visual schedule of upcoming SIP auto-debits, bill payments, and credit card due dates.
            </p>
          </div>

          <button
            onClick={() => setIsAdding(true)}
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-xs transition-colors flex items-center gap-1.5 self-start md:self-auto shrink-0"
          >
            <Plus size={15} /> Add Calendar Reminder
          </button>
        </div>
      </div>

      {/* 2. Interactive Calendar Grid */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-800 shadow-xs">
        <div className="grid grid-cols-7 gap-2">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
            <div key={day} className="text-center text-xs font-bold text-slate-400 py-2">
              {day}
            </div>
          ))}

          {/* Empty offset cells */}
          {Array.from({ length: startDayOffset }).map((_, i) => (
            <div key={`empty-${i}`} className="min-h-[90px] rounded-xl bg-slate-50/40 dark:bg-slate-900/20" />
          ))}

          {/* Days */}
          {Array.from({ length: daysInMonth }).map((_, i) => {
            const day = i + 1;
            const dateStr = `2026-08-${day.toString().padStart(2, '0')}`;
            const dayEvents = eventsByDate[dateStr] || [];
            const isToday = day === 28;

            return (
              <div
                key={day}
                onClick={() => setSelectedDay(day)}
                className={`min-h-[90px] p-2 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
                  isToday
                    ? 'border-emerald-500 bg-emerald-50/20 dark:bg-emerald-950/20 ring-1 ring-emerald-500/30'
                    : 'border-slate-100 dark:border-slate-700/80 bg-white dark:bg-slate-800/60 hover:bg-slate-50 dark:hover:bg-slate-700/40'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`text-xs font-bold ${
                      isToday
                        ? 'w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center text-[10px]'
                        : 'text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {day}
                  </span>
                  {dayEvents.length > 0 && (
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  )}
                </div>

                <div className="space-y-1 mt-1">
                  {dayEvents.slice(0, 2).map(ev => (
                    <div
                      key={ev.id}
                      className={`text-[9px] px-1.5 py-0.5 rounded-sm font-medium truncate ${getEventBadgeClass(
                        ev.type
                      )} ${ev.status === 'paid' ? 'opacity-60 line-through' : ''}`}
                    >
                      {ev.title}
                    </div>
                  ))}
                  {dayEvents.length > 2 && (
                    <div className="text-[9px] text-slate-400">+{dayEvents.length - 2} more</div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. Upcoming Events Ledger */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-800 shadow-xs">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-4">
          All August Scheduled Dues & Credits
        </h3>

        <div className="divide-y divide-slate-100 dark:divide-slate-700/60">
          {calendarEvents.map(ev => (
            <div key={ev.id} className="py-3 flex items-center justify-between text-xs">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => toggleCalendarEventStatus(ev.id)}
                  className={`w-5 h-5 rounded-full flex items-center justify-center transition-colors ${
                    ev.status === 'paid'
                      ? 'bg-emerald-600 text-white'
                      : 'border border-slate-300 dark:border-slate-600 hover:border-emerald-500'
                  }`}
                  title="Toggle paid status"
                >
                  {ev.status === 'paid' && <CheckCircle2 size={13} />}
                </button>
                <div>
                  <div
                    className={`font-semibold ${
                      ev.status === 'paid' ? 'line-through text-slate-400' : 'text-slate-900 dark:text-white'
                    }`}
                  >
                    {ev.title}
                  </div>
                  <div className="text-[11px] text-slate-400">{formatDate(ev.date)}</div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${getEventBadgeClass(ev.type)}`}>
                  {ev.type.toUpperCase()}
                </span>
                <span className="font-bold text-slate-900 dark:text-white">
                  {formatCurrency(ev.amount, currency, numberFormat)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add Reminder Modal */}
      {isAdding && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-xl border border-slate-200 dark:border-slate-700 text-xs">
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4">
              Add Calendar Event / Due Date
            </h3>
            <form onSubmit={handleAdd} className="space-y-3.5">
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Event Title
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. NIFTY Index Fund SIP, Electricity Bill"
                  value={newTitle}
                  onChange={e => setNewTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Amount (₹)
                  </label>
                  <input
                    type="number"
                    required
                    min="1"
                    value={newAmount}
                    onChange={e => setNewAmount(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Event Type
                  </label>
                  <select
                    value={newType}
                    onChange={e => setNewType(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white"
                  >
                    <option value="sip">SIP Investment</option>
                    <option value="emi">Loan EMI</option>
                    <option value="bill">Utility Bill</option>
                    <option value="salary">Salary Credit</option>
                    <option value="custom">Custom</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Date
                </label>
                <input
                  type="date"
                  required
                  value={newDate}
                  onChange={e => setNewDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAdding(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold shadow-xs"
                >
                  Save Reminder
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
