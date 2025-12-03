import React from 'react';
import { ChevronDown, Navigation, MapPin, UserPlus } from 'lucide-react';
import { Button } from '../components/Button';
import { VisitStatus } from '../types';
import { MOCK_TEAM, MOCK_USER } from '../constants';

interface NewVisitFormProps {
  onSave: () => void;
  onCancel: () => void;
}

export const NewVisitForm: React.FC<NewVisitFormProps> = ({ onSave, onCancel }) => {
  const [status, setStatus] = React.useState<VisitStatus>(VisitStatus.OPEN);
  const [assignedTo, setAssignedTo] = React.useState<string>(MOCK_USER.id || '');
  
  // Logic to determine if user can assign tasks (Manager/Director)
  const isManager = MOCK_USER.role.includes('Gerente') || MOCK_USER.role.includes('Diretor');

  return (
    <div className="flex flex-col h-full bg-gray-50 md:bg-white overflow-y-auto pb-6 no-scrollbar md:rounded-xl">
      {/* Top Status Tabs */}
      <div className="bg-white p-4 pb-2 sticky top-0 z-20 shadow-sm border-b border-gray-100 md:rounded-t-xl">
        <div className="bg-gray-100 p-1 rounded-lg flex">
            {[VisitStatus.OPEN, VisitStatus.COMPLETED, VisitStatus.CANCELED].map((s) => (
                <button
                    key={s}
                    onClick={() => setStatus(s)}
                    className={`flex-1 py-1.5 text-xs font-semibold rounded-md transition-all ${
                        status === s ? 'bg-blue-600 text-white shadow-sm' : 'text-gray-500 hover:text-gray-700'
                    }`}
                >
                    {s}
                </button>
            ))}
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Assignment Section (Only for Managers) */}
        {isManager && (
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
              <UserPlus size={20} className="text-blue-600" />
              Atribuição da Visita
            </h3>
            <div className="bg-blue-50 rounded-xl border border-blue-100 p-4">
               <label className="text-xs font-bold text-blue-800 block mb-2 uppercase tracking-wide">Responsável pela Execução</label>
               <div className="relative">
                  <select 
                    value={assignedTo}
                    onChange={(e) => setAssignedTo(e.target.value)}
                    className="w-full bg-white border border-blue-200 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 appearance-none font-medium"
                  >
                    <option value={MOCK_USER.id}>Eu mesmo ({MOCK_USER.name})</option>
                    <optgroup label="Meu Time">
                        {MOCK_TEAM.map(member => (
                            <option key={member.id} value={member.id}>{member.name} - {member.role}</option>
                        ))}
                    </optgroup>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" size={16} />
               </div>
               <p className="text-[10px] text-blue-600 mt-2">
                  O colaborador selecionado receberá uma notificação imediata.
               </p>
            </div>
          </div>
        )}

        {/* Client Data Section */}
        <div>
          <h3 className="text-lg font-bold text-gray-900 mb-3">Dados do Cliente</h3>
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="border-b border-gray-100 p-3">
              <label className="text-xs font-medium text-gray-500 block mb-1">Nome do Cliente</label>
              <input type="text" placeholder="Nome" className="w-full text-sm font-medium outline-none text-gray-900" />
            </div>
            <div className="p-3">
              <label className="text-xs font-medium text-gray-500 block mb-1">Data e Hora da Visita</label>
              <input type="datetime-local" className="w-full text-sm font-medium outline-none text-gray-900" />
            </div>
          </div>
        </div>

        {/* Status and Action */}
        <div>
          <h3 className="text-lg font-bold text-gray-900 mb-3">Status e Ação</h3>
          <div className="bg-white rounded-xl border border-gray-200 p-4 space-y-4">
            <div>
              <label className="text-xs font-medium text-gray-500 block mb-1">Próximos Passos</label>
              <div className="relative">
                <select className="w-full appearance-none bg-transparent border-b border-gray-200 py-2 text-sm font-medium text-gray-900 outline-none">
                  <option>Enviar Proposta</option>
                  <option>Agendar Retorno</option>
                  <option>Finalizar Contrato</option>
                </select>
                <ChevronDown className="absolute right-0 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              </div>
            </div>
            <div>
              <label className="text-xs font-medium text-gray-500 block mb-1">Observações</label>
              <textarea 
                rows={3} 
                className="w-full text-sm text-gray-900 placeholder-gray-400 outline-none resize-none"
                placeholder="Insira detalhes importantes..."
              ></textarea>
            </div>
          </div>
        </div>

        {/* Location Section */}
        <div>
          <h3 className="text-lg font-bold text-gray-900 mb-3">Localização</h3>
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="h-28 bg-gray-100 relative">
               <div className="absolute inset-0 bg-[url('https://upload.wikimedia.org/wikipedia/commons/e/ec/Map_of_st_petersburg_center.png')] bg-cover bg-center opacity-60"></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-gray-700">
                    <MapPin size={32} fill="currentColor" className="text-gray-700" />
                    <div className="absolute top-full left-1/2 -translate-x-1/2 whitespace-nowrap text-xs font-bold bg-white/80 px-1 rounded mt-1">São Paulo</div>
                </div>
               <div className="absolute bottom-2 left-2 flex items-center gap-1 opacity-70">
                 <span className="text-[10px] font-bold text-gray-600"> Maps</span>
               </div>
            </div>
            <button className="w-full py-3 flex items-center justify-center gap-2 text-gray-800 text-sm font-medium hover:bg-gray-50 active:bg-gray-100 transition-colors border-t border-gray-100">
              <Navigation size={16} className="text-blue-500" />
              Obter Localização Atual
            </button>
          </div>
        </div>

        <Button fullWidth onClick={onSave} className="shadow-lg shadow-blue-500/30">
          {isManager ? 'Agendar e Atribuir Visita' : 'Gerar Relatório PDF'}
        </Button>
      </div>
    </div>
  );
};