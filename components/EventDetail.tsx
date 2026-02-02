import React, { useState, useMemo, useRef, useEffect } from 'react';
import { CompetitionEvent, RoundRecord } from '../types';
import { Button } from './Button';
import { ArrowLeft, Save, Plus, Trash2, Trophy, Clock, Edit2, Lightbulb, Star, Award, PenTool, Sparkles } from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';

interface EventDetailProps {
  event: CompetitionEvent;
  onUpdateEvent: (updatedEvent: CompetitionEvent) => void;
  onBack: () => void;
}

export const EventDetail: React.FC<EventDetailProps> = ({ event, onUpdateEvent, onBack }) => {
  const [newRound, setNewRound] = useState<Partial<RoundRecord>>({
    roundName: '',
    scoreA: 0,
    scoreB: 0,
    note: '',
  });

  const scrollRef = useRef<HTMLDivElement>(null);
  const [entryDate, setEntryDate] = useState(new Date().toISOString().slice(0, 16));
  const [teacherNotes, setTeacherNotes] = useState(event.teacherNotes || '');

  const totalScoreA = useMemo(() => event.records.reduce((sum, r) => sum + r.scoreA, 0), [event.records]);
  const totalScoreB = useMemo(() => event.records.reduce((sum, r) => sum + r.scoreB, 0), [event.records]);
  
  const teamA = event.teamAName || 'Đội A';
  const teamB = event.teamBName || 'Đội B';

  const chartData = useMemo(() => {
    let accA = 0;
    let accB = 0;
    return event.records.map((r, index) => {
      accA += r.scoreA;
      accB += r.scoreB;
      return {
        name: r.roundName || `Lượt ${index + 1}`,
        [teamA]: accA,
        [teamB]: accB,
      };
    });
  }, [event.records, teamA, teamB]);

  // Pedagogical Calculations
  const maxScoreRound = useMemo(() => {
    if (event.records.length === 0) return null;
    return event.records.reduce((max, r) => (r.scoreA + r.scoreB) > (max.scoreA + max.scoreB) ? r : max, event.records[0]);
  }, [event.records]);

  const autoComment = useMemo(() => {
    if (totalScoreA === totalScoreB) return `Một trận đấu kịch tính đến phút chót! Cả ${teamA} và ${teamB} đều ngang tài ngang sức. Cần tuyên dương tinh thần thi đấu tuyệt vời của cả hai đội.`;
    const winner = totalScoreA > totalScoreB ? teamA : teamB;
    const loser = totalScoreA > totalScoreB ? teamB : teamA;
    const diff = Math.abs(totalScoreA - totalScoreB);
    
    if (diff > 50) return `Chúc mừng ${winner} với chiến thắng áp đảo! Đội đã thể hiện kiến thức vững vàng. ${loser} tuy chưa may mắn nhưng hãy cố gắng ôn tập kỹ hơn ở các phần thi sau nhé!`;
    return `Chúc mừng chiến thắng của ${winner}. Tuy nhiên, ${loser} cũng đã bám đuổi rất sát sao. Cả hai đội đều có những khoảnh khắc tỏa sáng rất đáng khen.`;
  }, [totalScoreA, totalScoreB, teamA, teamB]);

  const handleAddRound = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRound.roundName) return;

    const record: RoundRecord = {
      id: crypto.randomUUID(),
      timestamp: new Date(entryDate).toISOString(),
      roundName: newRound.roundName || 'Vòng thi',
      scoreA: Number(newRound.scoreA) || 0,
      scoreB: Number(newRound.scoreB) || 0,
      note: newRound.note || '',
    };

    const updatedEvent = {
      ...event,
      records: [...event.records, record],
    };

    onUpdateEvent(updatedEvent);
    setNewRound({ roundName: '', scoreA: 0, scoreB: 0, note: '' });
    setEntryDate(new Date().toISOString().slice(0, 16));
    
    setTimeout(() => {
        scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleDeleteRecord = (recordId: string) => {
    if(window.confirm('Bạn có chắc muốn xóa lượt ghi này?')) {
        const updatedEvent = {
            ...event,
            records: event.records.filter(r => r.id !== recordId)
        };
        onUpdateEvent(updatedEvent);
    }
  };

  const toggleStatus = () => {
      const newStatus = event.status === 'active' ? 'completed' : 'active';
      onUpdateEvent({ ...event, status: newStatus });
  };

  const handleSaveNotes = () => {
      onUpdateEvent({ ...event, teacherNotes: teacherNotes });
  };

  return (
    <div className="flex flex-col h-full space-y-6">
      {/* Header Section */}
      <div className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-10 border-b border-rose-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center">
              <button onClick={onBack} className="mr-4 text-gray-400 hover:text-rose-500 transition-colors bg-white rounded-full p-2 shadow-sm border border-gray-100">
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div>
                <h1 className="text-2xl font-black text-gray-800 tracking-tight">{event.title}</h1>
                <p className="text-sm text-gray-500 font-medium">{new Date(event.date).toLocaleDateString('vi-VN')}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
                 {event.status === 'active' ? (
                     <Button variant="secondary" onClick={toggleStatus} icon={<Save className="w-4 h-4" />}>
                        Kết thúc
                     </Button>
                 ) : (
                    <Button variant="ghost" onClick={toggleStatus}>
                        Mở lại ghi chép
                    </Button>
                 )}
            </div>
          </div>

          {/* Cute Scoreboard */}
          <div className="mt-6 grid grid-cols-2 gap-6">
            <div className={`relative overflow-hidden rounded-3xl p-5 border-2 transition-all ${totalScoreA > totalScoreB ? 'bg-rose-50 border-rose-300 shadow-lg' : 'bg-white border-rose-100'}`}>
               <div className="absolute top-0 right-0 p-2 opacity-10">
                   <Trophy className="w-24 h-24 text-rose-500" />
               </div>
               <div className="text-center relative z-10">
                  <div className="text-sm font-bold text-rose-500 uppercase tracking-widest mb-1">{teamA}</div>
                  <div className={`text-5xl font-black ${totalScoreA > totalScoreB ? 'text-rose-600' : 'text-gray-800'}`}>
                    {totalScoreA}
                  </div>
               </div>
            </div>

            <div className={`relative overflow-hidden rounded-3xl p-5 border-2 transition-all ${totalScoreB > totalScoreA ? 'bg-sky-50 border-sky-300 shadow-lg' : 'bg-white border-sky-100'}`}>
                <div className="absolute top-0 right-0 p-2 opacity-10">
                   <Trophy className="w-24 h-24 text-sky-500" />
               </div>
               <div className="text-center relative z-10">
                  <div className="text-sm font-bold text-sky-500 uppercase tracking-widest mb-1">{teamB}</div>
                  <div className={`text-5xl font-black ${totalScoreB > totalScoreA ? 'text-sky-600' : 'text-gray-800'}`}>
                    {totalScoreB}
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 w-full grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
            
            {/* PEDAGOGICAL CORNER (Show when Completed) */}
            {event.status === 'completed' && (
                <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl shadow-sm border-2 border-amber-100 p-6">
                    <div className="flex items-center mb-4">
                        <div className="bg-white p-2 rounded-full shadow-sm mr-3">
                             <Lightbulb className="w-6 h-6 text-amber-500" />
                        </div>
                        <h3 className="text-xl font-bold text-amber-800">Góc Sư Phạm & Tổng Kết</h3>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        {/* Auto Comment */}
                        <div className="bg-white rounded-2xl p-4 shadow-sm border border-amber-100">
                             <h4 className="flex items-center text-sm font-bold text-gray-500 uppercase mb-2">
                                <Sparkles className="w-4 h-4 mr-1 text-amber-500" />
                                Nhận xét chung
                             </h4>
                             <p className="text-gray-700 italic text-sm leading-relaxed">"{autoComment}"</p>
                        </div>
                        
                        {/* Highlights */}
                        <div className="bg-white rounded-2xl p-4 shadow-sm border border-amber-100">
                            <h4 className="flex items-center text-sm font-bold text-gray-500 uppercase mb-2">
                                <Award className="w-4 h-4 mr-1 text-amber-500" />
                                Điểm nhấn
                             </h4>
                             {maxScoreRound ? (
                                 <div className="text-sm">
                                    <p className="text-gray-700"><span className="font-bold text-gray-900">{maxScoreRound.roundName}</span> là vòng thi bùng nổ nhất với tổng điểm <span className="font-bold text-amber-600">{maxScoreRound.scoreA + maxScoreRound.scoreB}</span>.</p>
                                    <p className="text-gray-500 mt-1 text-xs">Hãy tuyên dương sự nỗ lực của cả 2 đội trong vòng này.</p>
                                 </div>
                             ) : <p className="text-sm text-gray-500">Chưa có dữ liệu nổi bật.</p>}
                        </div>
                    </div>

                    {/* Teacher Notes */}
                    <div className="bg-white rounded-2xl p-4 shadow-sm border border-amber-100">
                         <h4 className="flex items-center text-sm font-bold text-gray-500 uppercase mb-2">
                            <PenTool className="w-4 h-4 mr-1 text-amber-500" />
                            Rút kinh nghiệm & Lưu ý
                         </h4>
                         <textarea
                            className="w-full border-none focus:ring-0 text-gray-700 text-sm bg-transparent resize-y min-h-[100px] placeholder-gray-400"
                            placeholder="Ghi lại những câu hỏi học sinh hay sai, thái độ thi đấu, hoặc ý tưởng cho lần tổ chức sau..."
                            value={teacherNotes}
                            onChange={(e) => setTeacherNotes(e.target.value)}
                            onBlur={handleSaveNotes}
                         ></textarea>
                         <div className="text-right mt-2">
                            <span className="text-xs text-amber-400 font-medium">Tự động lưu khi nhập xong</span>
                         </div>
                    </div>
                </div>
            )}

            {/* Input Form (Only Active) */}
            {event.status === 'active' && (
                <div className="bg-white rounded-3xl shadow-sm hover:shadow-md transition-shadow p-6 border-2 border-indigo-50">
                    <h3 className="text-lg font-bold text-gray-800 mb-5 flex items-center">
                        <div className="bg-indigo-100 p-2 rounded-full mr-3">
                            <Plus className="w-5 h-5 text-indigo-600" />
                        </div>
                        Nhập kết quả mới
                    </h3>
                    <form onSubmit={handleAddRound} className="space-y-5">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div>
                                <label className="block text-sm font-bold text-gray-700 ml-1 mb-1">Tên phần thi</label>
                                <input
                                    type="text"
                                    required
                                    placeholder="VD: Khởi động..."
                                    className="block w-full rounded-2xl border-gray-200 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm border p-3 bg-gray-50"
                                    value={newRound.roundName}
                                    onChange={e => setNewRound({...newRound, roundName: e.target.value})}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 ml-1 mb-1">Thời gian</label>
                                <input
                                    type="datetime-local"
                                    required
                                    className="block w-full rounded-2xl border-gray-200 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm border p-3 bg-gray-50"
                                    value={entryDate}
                                    onChange={e => setEntryDate(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-5">
                            <div className="bg-rose-50 p-4 rounded-2xl border border-rose-100">
                                <label className="block text-xs font-bold text-rose-500 mb-2 uppercase text-center">Điểm {teamA}</label>
                                <input
                                    type="number"
                                    className="block w-full rounded-xl border-rose-200 shadow-sm focus:border-rose-500 focus:ring-rose-500 text-3xl font-black p-2 text-center text-rose-600"
                                    value={newRound.scoreA}
                                    onChange={e => setNewRound({...newRound, scoreA: Number(e.target.value)})}
                                />
                            </div>
                            <div className="bg-sky-50 p-4 rounded-2xl border border-sky-100">
                                <label className="block text-xs font-bold text-sky-500 mb-2 uppercase text-center">Điểm {teamB}</label>
                                <input
                                    type="number"
                                    className="block w-full rounded-xl border-sky-200 shadow-sm focus:border-sky-500 focus:ring-sky-500 text-3xl font-black p-2 text-center text-sky-600"
                                    value={newRound.scoreB}
                                    onChange={e => setNewRound({...newRound, scoreB: Number(e.target.value)})}
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-gray-700 ml-1 mb-1">Ghi chú thêm</label>
                            <input
                                type="text"
                                placeholder="Ghi chú nhanh..."
                                className="block w-full rounded-2xl border-gray-200 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm border p-3 bg-gray-50"
                                value={newRound.note}
                                onChange={e => setNewRound({...newRound, note: e.target.value})}
                            />
                        </div>

                        <div className="pt-2">
                            <Button type="submit" fullWidth className="h-12 text-lg">
                                Thêm kết quả
                            </Button>
                        </div>
                    </form>
                </div>
            )}

            {/* Timeline List */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="px-6 py-5 border-b border-gray-100 bg-gray-50/50 flex justify-between items-center">
                    <h3 className="text-lg font-bold text-gray-800">Dòng thời gian</h3>
                    <span className="px-3 py-1 bg-white rounded-full text-xs font-bold text-gray-500 shadow-sm">{event.records.length} sự kiện</span>
                </div>
                <div className="divide-y divide-gray-50">
                    {event.records.length === 0 ? (
                        <div className="p-12 text-center text-gray-400">
                            <Clock className="w-12 h-12 mx-auto mb-3 opacity-20" />
                            <p>Chưa có dữ liệu nào</p>
                        </div>
                    ) : (
                        event.records.map((record) => (
                            <div key={record.id} className="p-5 hover:bg-gray-50 transition-colors">
                                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                                    <div className="flex-1">
                                        <div className="flex items-center mb-2">
                                            <span className="text-xs font-bold px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full mr-2">
                                                {record.roundName}
                                            </span>
                                            <span className="text-xs text-gray-400 flex items-center font-medium">
                                                {new Date(record.timestamp).toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit'})}
                                            </span>
                                        </div>
                                        {record.note && (
                                            <p className="text-sm text-gray-600 italic pl-2 border-l-2 border-gray-200">"{record.note}"</p>
                                        )}
                                    </div>
                                    
                                    <div className="flex items-center gap-4">
                                        <div className="flex items-center bg-gray-100 rounded-xl p-1">
                                            <div className="px-4 py-1">
                                                <span className="block text-[10px] font-bold text-rose-500 uppercase text-center">{teamA}</span>
                                                <span className="block text-xl font-black text-gray-800 text-center">{record.scoreA}</span>
                                            </div>
                                            <div className="w-px h-8 bg-gray-200"></div>
                                            <div className="px-4 py-1">
                                                <span className="block text-[10px] font-bold text-sky-500 uppercase text-center">{teamB}</span>
                                                <span className="block text-xl font-black text-gray-800 text-center">{record.scoreB}</span>
                                            </div>
                                        </div>
                                        {event.status === 'active' && (
                                            <button 
                                                onClick={() => handleDeleteRecord(record.id)}
                                                className="p-2 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-full transition-all"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                    <div ref={scrollRef} />
                </div>
            </div>
        </div>

        {/* Right Column: Chart */}
        <div className="space-y-6">
             <div className="bg-white rounded-3xl shadow-sm p-6 border border-gray-100">
                <h3 className="text-lg font-bold text-gray-800 mb-6">Biểu đồ điểm số</h3>
                {event.records.length > 0 ? (
                    <div className="h-64 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={chartData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                                <XAxis dataKey="name" tick={{fontSize: 10, fill: '#9ca3af'}} axisLine={false} tickLine={false} />
                                <YAxis tick={{fontSize: 12, fill: '#9ca3af'}} axisLine={false} tickLine={false} />
                                <Tooltip 
                                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)', fontFamily: 'Nunito' }}
                                />
                                <Legend iconType="circle" />
                                <Line name={teamA} type="monotone" dataKey={teamA} stroke="#f43f5e" strokeWidth={3} dot={{r: 4, fill: '#f43f5e', strokeWidth: 0}} activeDot={{r: 6}} />
                                <Line name={teamB} type="monotone" dataKey={teamB} stroke="#0ea5e9" strokeWidth={3} dot={{r: 4, fill: '#0ea5e9', strokeWidth: 0}} activeDot={{r: 6}} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                ) : (
                    <div className="h-64 flex flex-col items-center justify-center text-gray-300 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
                        <Clock className="w-8 h-8 mb-2" />
                        <span className="text-xs font-bold">Chưa có dữ liệu</span>
                    </div>
                )}
             </div>

             <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-3xl p-6 border border-indigo-100">
                <div className="flex items-center mb-3">
                    <div className="bg-white p-2 rounded-full shadow-sm mr-3">
                         <Trophy className="w-5 h-5 text-indigo-500" />
                    </div>
                    <h4 className="text-indigo-900 font-bold">Lưu ý</h4>
                </div>
                <p className="text-sm text-indigo-700/80 font-medium leading-relaxed">
                    Dữ liệu được lưu tự động trên máy. Khi xong, hãy nhấn "Kết thúc" để xem Góc Sư Phạm nhé!
                </p>
             </div>
        </div>

      </div>
    </div>
  );
};