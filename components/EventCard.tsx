import React from 'react';
import { CompetitionEvent } from '../types';
import { Calendar, ChevronRight, CheckCircle, Clock, Trophy } from 'lucide-react';

interface EventCardProps {
  event: CompetitionEvent;
  onClick: (id: string) => void;
}

export const EventCard: React.FC<EventCardProps> = ({ event, onClick }) => {
  const totalScoreA = event.records.reduce((sum, r) => sum + r.scoreA, 0);
  const totalScoreB = event.records.reduce((sum, r) => sum + r.scoreB, 0);
  const teamA = event.teamAName || 'Đội A';
  const teamB = event.teamBName || 'Đội B';

  return (
    <div 
      onClick={() => onClick(event.id)}
      className="bg-white overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer border-2 border-rose-100 rounded-3xl group"
    >
      <div className="px-5 py-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-lg font-bold text-gray-800 truncate group-hover:text-rose-500 transition-colors">
              {event.title}
            </h3>
            <div className="mt-1 flex items-center text-sm text-gray-500">
              <Calendar className="flex-shrink-0 mr-1.5 h-4 w-4 text-rose-300" />
              {new Date(event.date).toLocaleDateString('vi-VN')}
            </div>
          </div>
          <div className="flex-shrink-0">
             {event.status === 'completed' ? (
               <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-green-100 text-green-700 border border-green-200">
                 <Trophy className="w-3 h-3 mr-1" /> Xong
               </span>
             ) : (
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-yellow-100 text-yellow-700 border border-yellow-200">
                  <Clock className="w-3 h-3 mr-1" /> Đang thi
                </span>
             )}
          </div>
        </div>

        <div className="mt-4 bg-gradient-to-br from-rose-50 to-sky-50 rounded-2xl p-4 border border-white shadow-inner">
            <div className="flex justify-between items-center text-center">
                <div className="flex-1">
                    <span className="block text-xs font-bold text-rose-500 uppercase truncate px-1">{teamA}</span>
                    <span className={`block text-3xl font-extrabold mt-1 ${totalScoreA > totalScoreB ? 'text-rose-600 drop-shadow-sm' : 'text-gray-700'}`}>
                        {totalScoreA}
                    </span>
                </div>
                <div className="text-gray-300 font-light text-xl px-2">VS</div>
                <div className="flex-1">
                    <span className="block text-xs font-bold text-sky-500 uppercase truncate px-1">{teamB}</span>
                    <span className={`block text-3xl font-extrabold mt-1 ${totalScoreB > totalScoreA ? 'text-sky-600 drop-shadow-sm' : 'text-gray-700'}`}>
                        {totalScoreB}
                    </span>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};