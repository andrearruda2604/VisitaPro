import React from 'react';
import { Visit } from '../types';
import { User, Phone, Mail, MapPin, Plus, FileDown, Briefcase } from 'lucide-react';
import { Button } from '../components/Button';
import { MOCK_CLIENTS } from '../constants';

interface VisitDetailsProps {
  visit: Visit;
  onEdit: () => void;
}

export const VisitDetails: React.FC<VisitDetailsProps> = ({ visit, onEdit }) => {
  const client = MOCK_CLIENTS.find(c => c.id === visit.clientId) || MOCK_CLIENTS[0];

  return (
    <div className="flex flex-col h-full bg-gray-50 md:bg-white overflow-y-auto pb-6 no-scrollbar md:rounded-xl">
      {/* Map Header */}
      <div className="bg-white p-4 pb-0 shadow-sm z-10 md:rounded-t-xl">
        <div className="rounded-xl overflow-hidden border border-gray-200 relative mb-4">
          <div className="h-32 bg-gray-200 relative">
            <div className="absolute inset-0 bg-[url('https://upload.wikimedia.org/wikipedia/commons/e/ec/Map_of_st_petersburg_center.png')] bg-cover bg-center opacity-60"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-blue-800 drop-shadow-md">
                <MapPin size={40} fill="currentColor" />
            </div>
          </div>
          <div className="p-3 bg-white text-center">
            <h3 className="text-sm font-bold text-gray-900">{client.address}</h3>
            <p className="text-xs text-gray-500 mt-1">14 de Maio, 14:00</p>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Assignment Info (If applicable) */}
        {visit.assignedUserName && (
           <div className="bg-blue-50 rounded-xl border border-blue-100 p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white text-blue-600 flex items-center justify-center font-bold border border-blue-100 shadow-sm">
                  {visit.assignedUserName.substring(0,2).toUpperCase()}
              </div>
              <div>
                  <p className="text-[10px] font-bold text-blue-600 uppercase tracking-wide">Responsável pela Visita</p>
                  <p className="text-sm font-bold text-gray-900">{visit.assignedUserName}</p>
              </div>
           </div>
        )}

        {/* Client Info */}
        <div className="bg-white rounded-xl border border-gray-200 p-4">
            <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wide mb-3">Cliente</h4>
            <div className="space-y-3">
                <div className="flex items-center gap-3">
                    <User size={18} className="text-gray-400" />
                    <span className="text-sm text-gray-800 font-medium">{client.name} - {client.company}</span>
                </div>
                <div className="flex items-center gap-3">
                    <Phone size={18} className="text-gray-400" />
                    <span className="text-sm text-gray-800">{client.phone}</span>
                </div>
                <div className="flex items-center gap-3">
                    <Mail size={18} className="text-gray-400" />
                    <span className="text-sm text-gray-800 truncate">{client.email}</span>
                </div>
            </div>
        </div>

        {/* Purpose */}
        <div className="bg-white rounded-xl border border-gray-200 p-4">
            <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wide mb-2">Propósito da Visita</h4>
            <p className="text-sm text-gray-800 leading-relaxed">
                {visit.purpose || 'Acompanhamento de rotina.'}
            </p>
        </div>

        {/* Notes */}
        <div className="bg-white rounded-xl border border-gray-200 p-4">
            <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wide mb-2">Anotações</h4>
            <div className="bg-gray-50 p-3 rounded-lg border border-gray-100">
                 <p className="text-sm text-gray-700 leading-relaxed">
                    {visit.notes || 'Nenhuma anotação registrada.'}
                </p>
            </div>
        </div>

        {/* Photos */}
        <div className="bg-white rounded-xl border border-gray-200 p-4">
            <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wide mb-3">Fotos</h4>
            <div className="grid grid-cols-4 gap-2">
                {visit.photos?.map((photo, i) => (
                    <div key={i} className="aspect-square rounded-lg overflow-hidden bg-gray-100">
                        <img src={photo} alt={`Foto ${i}`} className="w-full h-full object-cover" />
                    </div>
                ))}
                <button className="aspect-square rounded-lg bg-gray-50 border-2 border-dashed border-gray-300 flex items-center justify-center text-gray-400 hover:text-blue-500 hover:border-blue-500 hover:bg-blue-50 transition-all">
                    <Plus size={24} />
                </button>
            </div>
        </div>
        
        <div className="flex items-center justify-center gap-2 pt-2 pb-6">
             <div className="flex items-center gap-2 text-gray-500 font-semibold text-sm">
                 <div className="w-5 h-5 bg-gray-800 text-white flex items-center justify-center rounded text-[10px] font-bold">C</div>
                 ConstruRelatórios
             </div>
        </div>

        <Button fullWidth className="shadow-lg shadow-blue-500/30 flex items-center justify-center gap-2">
           <FileDown size={18} />
           Gerar Relatório PDF com Logo
        </Button>
      </div>
    </div>
  );
};