import React from 'react';
import { Search, Calendar, FileText, ClipboardList, MapPin, Filter, X, List as ListIcon, Map as MapIcon, User } from 'lucide-react';
import { Visit, VisitStatus } from '../types';

interface DashboardProps {
  visits: Visit[];
  onVisitClick: (visit: Visit) => void;
  onNewVisit: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ visits, onVisitClick, onNewVisit }) => {
  const [viewMode, setViewMode] = React.useState<'list' | 'map'>('list');
  const [searchText, setSearchText] = React.useState('');
  const [statusFilter, setStatusFilter] = React.useState<'ALL' | VisitStatus>('ALL');
  const [dateFilter, setDateFilter] = React.useState('');
  const [showFilters, setShowFilters] = React.useState(false);

  // Dynamic stats calculation based on the full list of visits
  const stats = {
    total: visits.length,
    pending: visits.filter(v => v.status === VisitStatus.PENDING).length,
    completed: visits.filter(v => v.status === VisitStatus.COMPLETED).length
  };

  // Helper to normalize mock dates to YYYY-MM-DD
  const normalizeDate = (dateStr: string) => {
    const today = new Date();
    today.setHours(0,0,0,0);
    
    if (dateStr.toLowerCase() === 'hoje') return today.toISOString().split('T')[0];
    
    if (dateStr.toLowerCase() === 'ontem') {
        const d = new Date(today);
        d.setDate(d.getDate() - 1);
        return d.toISOString().split('T')[0];
    }
    return null;
  };

  const filteredVisits = visits.filter(visit => {
    // Text Search
    const searchContent = (visit.clientName + ' ' + (visit.purpose || '') + ' ' + visit.id + ' ' + (visit.assignedUserName || '')).toLowerCase();
    if (searchText && !searchContent.includes(searchText.toLowerCase())) return false;

    // Status Filter
    if (statusFilter !== 'ALL' && visit.status !== statusFilter) return false;

    // Date Filter
    if (dateFilter) {
        const normalized = normalizeDate(visit.date);
        if (normalized) {
             if (normalized !== dateFilter) return false;
        } else {
             return false;
        }
    }

    return true;
  });

  // Render content for the list part
  const renderList = () => (
    <div className="space-y-3 p-4 pb-24 md:pb-4 overflow-y-auto no-scrollbar h-full">
        {filteredVisits.length > 0 ? (
        filteredVisits.map((visit) => (
            <div 
            key={visit.id} 
            onClick={() => onVisitClick(visit)}
            className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm active:scale-[0.99] md:hover:scale-[1.01] md:hover:shadow-md transition-all cursor-pointer flex flex-col gap-3 group"
            >
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gray-50 border border-gray-100 group-hover:bg-blue-50 transition-colors flex items-center justify-center text-gray-400 group-hover:text-blue-600 shrink-0">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                        </div>
                        <div>
                            <h3 className="font-semibold text-gray-900 leading-tight">{visit.clientName}</h3>
                            <div className="flex items-center text-xs text-gray-500 mt-1">
                                <span>{visit.date}</span>
                                <span className="mx-1">•</span>
                                <span>{visit.time}</span>
                            </div>
                        </div>
                    </div>
                    
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide border ${
                        visit.status === VisitStatus.COMPLETED 
                        ? 'bg-green-50 text-green-700 border-green-200' 
                        : visit.status === VisitStatus.PENDING 
                        ? 'bg-orange-50 text-orange-700 border-orange-200'
                        : visit.status === VisitStatus.CANCELED
                        ? 'bg-red-50 text-red-700 border-red-200'
                        : 'bg-gray-100 text-gray-700 border-gray-200'
                    }`}>
                        {visit.status}
                    </span>
                </div>
                
                {visit.assignedUserName && (
                     <div className="flex items-center gap-2 pt-2 border-t border-gray-100 mt-1">
                         <div className="flex items-center gap-1.5 bg-gray-50 px-2 py-1 rounded text-xs text-gray-600">
                            <User size={12} className="text-gray-400" />
                            <span>Resp: <span className="font-medium text-gray-800">{visit.assignedUserName}</span></span>
                         </div>
                     </div>
                )}
            </div>
        ))
        ) : (
            <div className="flex flex-col items-center justify-center py-12 text-gray-400 h-64 border-2 border-dashed border-gray-200 rounded-2xl bg-gray-50/50">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-4 shadow-sm">
                <Search size={24} className="opacity-50" />
                </div>
                <p className="text-sm font-semibold text-gray-500">Nenhuma visita encontrada.</p>
                <p className="text-xs text-gray-400 mt-1">Tente ajustar seus filtros.</p>
                <button 
                onClick={() => {setSearchText(''); setStatusFilter('ALL'); setDateFilter('')}}
                className="mt-4 text-blue-600 text-xs font-bold hover:underline"
                >
                Limpar Filtros
                </button>
            </div>
        )}
    </div>
  );

  return (
    <div className="flex flex-col h-full bg-gray-50 overflow-hidden relative">
      {/* Search & Filter Bar */}
      <div className="bg-white border-b border-gray-200 shrink-0 z-20">
        <div className="p-4 flex gap-3 items-center max-w-full overflow-x-auto no-scrollbar">
            <div className="relative flex-1 min-w-[200px] md:max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                    type="text"
                    placeholder="Buscar clientes, responsável..."
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                    className="w-full bg-gray-100 rounded-lg pl-10 pr-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500/50 focus:bg-white transition-all border border-transparent focus:border-blue-200"
                />
                {searchText && (
                    <button 
                        onClick={() => setSearchText('')}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                        <X size={14} />
                    </button>
                )}
            </div>
            
            <div className="h-6 w-px bg-gray-200 mx-1 hidden md:block"></div>

            <div className="flex gap-2 overflow-x-auto no-scrollbar flex-1">
                {/* Desktop Quick Filters */}
                <div className="hidden md:flex gap-2">
                     <button
                        onClick={() => setStatusFilter('ALL')}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${statusFilter === 'ALL' ? 'bg-blue-600 text-white border-blue-600 shadow-sm' : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'}`}
                    >
                        Todos
                    </button>
                    {Object.values(VisitStatus).map(status => (
                        <button
                            key={status}
                            onClick={() => setStatusFilter(status)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all whitespace-nowrap ${statusFilter === status ? 'bg-blue-600 text-white border-blue-600 shadow-sm' : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'}`}
                        >
                            {status}
                        </button>
                    ))}
                </div>

                 <button 
                    onClick={() => setShowFilters(!showFilters)}
                    className={`md:hidden p-2 rounded-lg border transition-colors flex items-center justify-center relative ${showFilters || (statusFilter !== 'ALL' || dateFilter) ? 'bg-blue-50 border-blue-200 text-blue-600' : 'bg-white border-gray-200 text-gray-500 hover:bg-gray-50'}`}
                >
                    <Filter size={20} />
                    {(statusFilter !== 'ALL' || dateFilter) && (
                        <div className="w-2.5 h-2.5 bg-blue-600 rounded-full absolute -top-1 -right-1 border-2 border-white" />
                    )}
                </button>
            </div>
            
            <div className="hidden md:flex items-center gap-2">
                 <div className="relative">
                        <input 
                            type="date" 
                            value={dateFilter}
                            onChange={(e) => setDateFilter(e.target.value)}
                            className="pl-8 pr-3 py-1.5 border border-gray-200 rounded-lg text-xs text-gray-700 outline-none focus:border-blue-500 bg-white"
                        />
                        <Calendar className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={14} />
                </div>
            </div>
        </div>

        {/* Mobile Expandable Filter Panel */}
        <div className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${showFilters ? 'max-h-64 opacity-100 border-t border-gray-100' : 'max-h-0 opacity-0'}`}>
            <div className="p-4 bg-gray-50/50 space-y-4">
                <div>
                    <div className="flex justify-between items-center mb-2">
                         <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Status</label>
                         {statusFilter !== 'ALL' && (
                             <button onClick={() => setStatusFilter('ALL')} className="text-xs text-blue-600 font-bold hover:underline">Limpar</button>
                         )}
                    </div>
                    <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                        <button
                            onClick={() => setStatusFilter('ALL')}
                            className={`px-4 py-1.5 rounded-full text-xs font-semibold border whitespace-nowrap transition-all ${statusFilter === 'ALL' ? 'bg-blue-600 text-white border-blue-600 shadow-md transform scale-105' : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'}`}
                        >
                            Todos
                        </button>
                        {Object.values(VisitStatus).map(status => (
                            <button
                                key={status}
                                onClick={() => setStatusFilter(status)}
                                className={`px-4 py-1.5 rounded-full text-xs font-semibold border whitespace-nowrap transition-all ${statusFilter === status ? 'bg-blue-600 text-white border-blue-600 shadow-md transform scale-105' : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'}`}
                            >
                                {status}
                            </button>
                        ))}
                    </div>
                </div>
                <div>
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 block">Data</label>
                    <div className="relative">
                        <input 
                            type="date" 
                            value={dateFilter}
                            onChange={(e) => setDateFilter(e.target.value)}
                            className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-700 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 bg-white shadow-sm"
                        />
                         {dateFilter && (
                             <button 
                                onClick={() => setDateFilter('')}
                                className="absolute right-10 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 p-1"
                             >
                                <X size={16} />
                             </button>
                        )}
                        <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
                    </div>
                </div>
            </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row flex-1 overflow-hidden">
         {/* LEFT PANEL (List & Stats) */}
         <div className={`flex flex-col bg-gray-50 md:border-r md:border-gray-200 md:w-[400px] lg:w-[450px] shrink-0 transition-all ${viewMode === 'map' ? 'hidden md:flex' : 'flex-1'}`}>
            
             {/* Stat Cards Row */}
            <div className="p-4 grid grid-cols-3 gap-3 border-b border-gray-100 bg-white shrink-0">
                <div className="bg-blue-50/50 p-2.5 rounded-xl border border-blue-100 flex flex-col items-center justify-center text-center">
                    <span className="text-[10px] text-blue-600 font-bold uppercase tracking-wide mb-1">Total</span>
                    <span className="text-xl font-bold text-gray-900">{stats.total}</span>
                </div>
                
                <div className="bg-orange-50/50 p-2.5 rounded-xl border border-orange-100 flex flex-col items-center justify-center text-center">
                    <span className="text-[10px] text-orange-600 font-bold uppercase tracking-wide mb-1">Pendentes</span>
                    <span className="text-xl font-bold text-gray-900">{stats.pending}</span>
                </div>

                <div className="bg-green-50/50 p-2.5 rounded-xl border border-green-100 flex flex-col items-center justify-center text-center">
                    <span className="text-[10px] text-green-600 font-bold uppercase tracking-wide mb-1">Concluídos</span>
                    <span className="text-xl font-bold text-gray-900">{stats.completed}</span>
                </div>
            </div>
            
            {/* Visit List */}
            {renderList()}
         </div>

         {/* RIGHT PANEL (Map) */}
         <div className={`flex-1 relative bg-gray-200 transition-all ${viewMode === 'list' ? 'hidden md:block' : 'block'}`}>
             {/* Map Background */}
            <div className="absolute inset-0 bg-[url('https://upload.wikimedia.org/wikipedia/commons/e/ec/Map_of_st_petersburg_center.png')] bg-cover bg-center opacity-80 mix-blend-multiply grayscale-[0.2]"></div>
            
            {/* Map Overlay Controls */}
             <div className="absolute top-4 right-4 flex flex-col gap-2 z-10">
                 <button className="bg-white p-2 rounded-lg shadow-md border border-gray-200 text-gray-600 hover:text-blue-600 hover:bg-gray-50">
                     <MapPin size={20} />
                 </button>
             </div>
             
             {/* Map Pins (Simulated) */}
             {filteredVisits.map((visit, index) => (
                <div 
                    key={visit.id}
                    className="absolute transform -translate-x-1/2 -translate-y-full hover:z-20 cursor-pointer group"
                    style={{ 
                        top: `${40 + (index * 10)}%`, 
                        left: `${30 + (index * 15)}%` 
                    }}
                    onClick={() => onVisitClick(visit)}
                >
                    <div className={`relative transition-transform hover:scale-110 ${visit.status === VisitStatus.COMPLETED ? 'text-green-600' : visit.status === VisitStatus.PENDING ? 'text-orange-500' : 'text-gray-500'}`}>
                        <MapPin size={40} fill="currentColor" />
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-3/4 text-white text-xs font-bold">{index + 1}</div>
                    </div>
                    <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 bg-white px-3 py-1.5 rounded-lg shadow-lg border border-gray-100 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-30 pointer-events-none">
                        <p className="text-xs font-bold text-gray-900">{visit.clientName}</p>
                         {visit.assignedUserName && (
                             <p className="text-[9px] text-gray-500">Resp: {visit.assignedUserName}</p>
                         )}
                        <p className="text-[10px] text-gray-500">{visit.status}</p>
                    </div>
                </div>
             ))}

            <button className="absolute bottom-6 right-6 bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg hover:bg-blue-700 active:scale-95 transition-all flex items-center gap-2">
                <MapPin size={16} /> Minha Localização
            </button>
            <div className="absolute bottom-4 left-4 flex items-center gap-1 opacity-70 bg-white/50 px-2 py-1 rounded backdrop-blur-sm">
                 <img src="https://upload.wikimedia.org/wikipedia/commons/1/19/Apple_Maps_logo_2012.png" className="w-3 h-3" alt="logo"/>
                 <span className="text-[10px] font-bold text-gray-700">MapData ©2025</span>
             </div>
         </div>

        {/* Mobile View Toggle (Floating) */}
        <div className="md:hidden absolute bottom-20 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur shadow-lg border border-gray-200 p-1 rounded-full flex gap-1 z-30">
          <button
            onClick={() => setViewMode('list')}
            className={`px-4 py-2 rounded-full flex items-center gap-2 text-xs font-bold transition-all ${
              viewMode === 'list' ? 'bg-blue-600 text-white shadow-sm' : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <ListIcon size={16} /> Lista
          </button>
          <button
            onClick={() => setViewMode('map')}
            className={`px-4 py-2 rounded-full flex items-center gap-2 text-xs font-bold transition-all ${
              viewMode === 'map' ? 'bg-blue-600 text-white shadow-sm' : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <MapIcon size={16} /> Mapa
          </button>
        </div>

      </div>
    </div>
  );
};