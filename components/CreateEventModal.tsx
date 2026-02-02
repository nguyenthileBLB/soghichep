import React, { useState } from 'react';
import { Button } from './Button';
import { X, Users } from 'lucide-react';

interface CreateEventModalProps {
  onClose: () => void;
  onCreate: (title: string, date: string, teamA: string, teamB: string) => void;
}

export const CreateEventModal: React.FC<CreateEventModalProps> = ({ onClose, onCreate }) => {
  const [title, setTitle] = useState('');
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [teamA, setTeamA] = useState('Đội A');
  const [teamB, setTeamB] = useState('Đội B');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title && date) {
      onCreate(title, date, teamA || 'Đội A', teamB || 'Đội B');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 backdrop-blur-sm bg-rose-900/20">
      <div className="bg-white rounded-3xl shadow-2xl transform transition-all sm:max-w-lg w-full border-4 border-white ring-4 ring-rose-100">
        <div className="px-6 py-5 flex justify-between items-center border-b border-rose-100 bg-rose-50/50 rounded-t-3xl">
          <h3 className="text-xl font-bold text-rose-800 flex items-center">
            <span className="mr-2">✨</span> Tạo sổ ghi chép mới
          </h3>
          <button onClick={onClose} className="text-rose-400 hover:text-rose-600 bg-white p-1 rounded-full shadow-sm">
            <X className="w-5 h-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="px-6 py-6 space-y-5">
            <div>
              <label htmlFor="title" className="block text-sm font-bold text-gray-700 mb-1">Tên sự kiện / Cuộc thi</label>
              <input
                type="text"
                id="title"
                required
                className="block w-full rounded-2xl border-rose-200 shadow-sm focus:border-rose-500 focus:ring-rose-500 sm:text-sm border p-3 bg-rose-50/30"
                placeholder="VD: Rung chuông vàng Khối 10"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
                 <div>
                  <label className="block text-sm font-bold text-rose-600 mb-1">Tên Đội 1 (Đỏ)</label>
                  <input
                    type="text"
                    className="block w-full rounded-2xl border-rose-200 shadow-sm focus:border-rose-500 focus:ring-rose-500 sm:text-sm border p-3 bg-white"
                    placeholder="VD: Đội Thỏ Trắng"
                    value={teamA}
                    onChange={(e) => setTeamA(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-sky-600 mb-1">Tên Đội 2 (Xanh)</label>
                  <input
                    type="text"
                    className="block w-full rounded-2xl border-sky-200 shadow-sm focus:border-sky-500 focus:ring-sky-500 sm:text-sm border p-3 bg-white"
                    placeholder="VD: Đội Gấu Nâu"
                    value={teamB}
                    onChange={(e) => setTeamB(e.target.value)}
                  />
                </div>
            </div>

            <div>
              <label htmlFor="date" className="block text-sm font-bold text-gray-700 mb-1">Ngày diễn ra</label>
              <input
                type="date"
                id="date"
                required
                className="block w-full rounded-2xl border-rose-200 shadow-sm focus:border-rose-500 focus:ring-rose-500 sm:text-sm border p-3 bg-rose-50/30"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>
          </div>
          <div className="px-6 py-4 bg-gray-50 rounded-b-3xl flex justify-end gap-3">
             <Button type="button" variant="secondary" onClick={onClose}>
              Hủy bỏ
            </Button>
            <Button type="submit">
              Tạo ngay
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};