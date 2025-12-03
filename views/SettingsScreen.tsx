import React, { useState } from 'react';
import { 
  User as UserIcon, 
  Upload, 
  Download, 
  Plus, 
  Trash2, 
  Settings, 
  Image as ImageIcon,
  Save,
  Briefcase,
  Layers,
  Check
} from 'lucide-react';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { CustomField, User } from '../types';
import { MOCK_USER, ROLES_LIST, HIERARCHY_LIST } from '../constants';

export const SettingsScreen: React.FC = () => {
  const [activeSection, setActiveSection] = useState<'profile' | 'branding' | 'fields' | 'data'>('profile');
  
  // User Profile State
  const [user, setUser] = useState<User>(MOCK_USER);

  // Branding State
  const [logoPreview, setLogoPreview] = useState<string | null>('https://via.placeholder.com/150x50?text=LOGO+APP');

  // Custom Fields State
  const [customFields, setCustomFields] = useState<CustomField[]>([
    { id: '1', label: 'EPIs Verificados', type: 'boolean', required: true },
    { id: '2', label: 'Temperatura do Local (°C)', type: 'number', required: false }
  ]);
  const [newFieldLabel, setNewFieldLabel] = useState('');
  const [newFieldType, setNewFieldType] = useState<CustomField['type']>('text');

  const handleAddField = () => {
    if (!newFieldLabel) return;
    const newField: CustomField = {
      id: Date.now().toString(),
      label: newFieldLabel,
      type: newFieldType,
      required: false
    };
    setCustomFields([...customFields, newField]);
    setNewFieldLabel('');
  };

  const removeField = (id: string) => {
    setCustomFields(customFields.filter(f => f.id !== id));
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const renderSectionMenu = () => (
    <div className="flex overflow-x-auto no-scrollbar gap-2 mb-6 pb-2 border-b border-gray-100">
      <button 
        onClick={() => setActiveSection('profile')}
        className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all ${activeSection === 'profile' ? 'bg-blue-600 text-white shadow-md' : 'bg-white text-gray-600 border border-gray-200'}`}
      >
        Perfil & Acesso
      </button>
      <button 
        onClick={() => setActiveSection('branding')}
        className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all ${activeSection === 'branding' ? 'bg-blue-600 text-white shadow-md' : 'bg-white text-gray-600 border border-gray-200'}`}
      >
        Marca & Logo
      </button>
      <button 
        onClick={() => setActiveSection('fields')}
        className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all ${activeSection === 'fields' ? 'bg-blue-600 text-white shadow-md' : 'bg-white text-gray-600 border border-gray-200'}`}
      >
        Campos Customizados
      </button>
      <button 
        onClick={() => setActiveSection('data')}
        className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all ${activeSection === 'data' ? 'bg-blue-600 text-white shadow-md' : 'bg-white text-gray-600 border border-gray-200'}`}
      >
        Dados
      </button>
    </div>
  );

  return (
    <div className="flex flex-col h-full bg-gray-50 overflow-y-auto pb-24 no-scrollbar">
      <div className="bg-white p-4 border-b border-gray-200 sticky top-0 z-10">
        <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
          <Settings className="text-blue-600" size={24} />
          Configurações
        </h2>
      </div>

      <div className="p-4">
        {renderSectionMenu()}

        {/* PROFILE SECTION */}
        {activeSection === 'profile' && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
            <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
              <div className="flex items-center gap-4 mb-6">
                <img 
                  src={user.photoUrl} 
                  alt={user.name} 
                  className="w-16 h-16 rounded-full border-2 border-blue-100 object-cover"
                />
                <div>
                  <h3 className="font-bold text-lg text-gray-900">{user.name}</h3>
                  <p className="text-sm text-gray-500">{user.email}</p>
                </div>
              </div>

              <div className="space-y-4">
                <Input 
                  label="Nome Completo" 
                  value={user.name}
                  onChange={(e) => setUser({...user, name: e.target.value})}
                  icon={<UserIcon size={18} />}
                />

                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                    <Briefcase size={16} /> Cargo
                  </label>
                  <div className="relative">
                    <select 
                      value={user.role}
                      onChange={(e) => setUser({...user, role: e.target.value})}
                      className="w-full border border-gray-300 rounded-lg py-3 px-4 text-gray-800 appearance-none bg-white outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      {ROLES_LIST.map(role => (
                        <option key={role} value={role}>{role}</option>
                      ))}
                    </select>
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                    <Layers size={16} /> Hierarquia (Acesso)
                  </label>
                  <div className="relative">
                    <select 
                      value={user.hierarchy}
                      onChange={(e) => setUser({...user, hierarchy: e.target.value})}
                      className="w-full border border-gray-300 rounded-lg py-3 px-4 text-gray-800 appearance-none bg-white outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      {HIERARCHY_LIST.map(h => (
                        <option key={h} value={h}>{h}</option>
                      ))}
                    </select>
                     <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                    </div>
                  </div>
                  <p className="text-[10px] text-gray-500 mt-1">A hierarquia define quais dados e relatórios este usuário pode visualizar.</p>
                </div>

                <Button fullWidth className="mt-4">
                  <Save size={18} /> Salvar Alterações
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* BRANDING SECTION */}
        {activeSection === 'branding' && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
             <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
                <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <ImageIcon size={20} className="text-purple-600"/> Logo do Aplicativo
                </h3>
                <p className="text-sm text-gray-600 mb-4">Este logo será exibido no cabeçalho do app e no topo de todos os relatórios PDF gerados.</p>
                
                <div className="bg-gray-100 border-2 border-dashed border-gray-300 rounded-xl p-8 flex flex-col items-center justify-center mb-4 relative overflow-hidden group">
                    {logoPreview ? (
                        <img src={logoPreview} alt="Logo Preview" className="max-h-24 object-contain mb-2" />
                    ) : (
                        <ImageIcon size={48} className="text-gray-300 mb-2" />
                    )}
                    <input 
                        type="file" 
                        accept="image/*" 
                        onChange={handleLogoUpload}
                        className="absolute inset-0 opacity-0 cursor-pointer" 
                    />
                    <span className="text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full mt-2 pointer-events-none">
                        Clique para alterar
                    </span>
                </div>
                
                <div className="flex gap-2 items-center text-xs text-gray-500">
                    <Check size={14} className="text-green-500" />
                    <span>Aplicado em Relatórios PDF</span>
                </div>
                <div className="flex gap-2 items-center text-xs text-gray-500 mt-1">
                    <Check size={14} className="text-green-500" />
                    <span>Aplicado no Cabeçalho do App</span>
                </div>
             </div>
          </div>
        )}

        {/* CUSTOM FIELDS SECTION */}
        {activeSection === 'fields' && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
             <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
                <div className="mb-6">
                    <h3 className="font-bold text-gray-900 mb-1">Criar Novo Campo</h3>
                    <p className="text-xs text-gray-500">Adicione campos específicos para seus relatórios de visita.</p>
                </div>

                <div className="flex flex-col gap-3 mb-6 bg-gray-50 p-3 rounded-lg border border-gray-100">
                    <Input 
                        placeholder="Nome do Campo (ex: Clima, Equipamento)" 
                        value={newFieldLabel}
                        onChange={(e) => setNewFieldLabel(e.target.value)}
                        className="bg-white"
                    />
                    <div className="flex gap-2">
                        <select 
                            value={newFieldType}
                            onChange={(e) => setNewFieldType(e.target.value as any)}
                            className="flex-1 border border-gray-300 rounded-lg px-3 text-sm bg-white outline-none focus:border-blue-500"
                        >
                            <option value="text">Texto</option>
                            <option value="number">Número</option>
                            <option value="date">Data</option>
                            <option value="boolean">Sim/Não</option>
                            <option value="list">Lista</option>
                        </select>
                        <Button onClick={handleAddField} className="px-6">
                            <Plus size={20} />
                        </Button>
                    </div>
                </div>

                <div className="space-y-3">
                    <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider">Campos Ativos</h4>
                    {customFields.length === 0 && <p className="text-sm text-gray-400 italic">Nenhum campo customizado criado.</p>}
                    
                    {customFields.map((field) => (
                        <div key={field.id} className="flex items-center justify-between bg-white border border-gray-200 p-3 rounded-lg shadow-sm">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-xs uppercase">
                                    {field.type.substring(0,2)}
                                </div>
                                <div>
                                    <p className="font-medium text-gray-900 text-sm">{field.label}</p>
                                    <p className="text-[10px] text-gray-500 capitalize">{field.type}</p>
                                </div>
                            </div>
                            <button 
                                onClick={() => removeField(field.id)}
                                className="text-gray-400 hover:text-red-500 transition-colors p-2"
                            >
                                <Trash2 size={18} />
                            </button>
                        </div>
                    ))}
                </div>
             </div>
          </div>
        )}

        {/* DATA MANAGEMENT SECTION */}
        {activeSection === 'data' && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
            {/* Import/Export Card */}
            <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm space-y-4">
                <h3 className="font-bold text-gray-900 flex items-center gap-2">
                    <Download size={20} className="text-green-600"/> Exportação de Dados
                </h3>
                <p className="text-sm text-gray-600">Baixe os dados completos em formato JSON ou CSV para backup ou análise externa.</p>
                <div className="grid grid-cols-2 gap-3">
                    <Button variant="outline" className="text-xs h-auto py-2">
                        Exportar Colaboradores
                    </Button>
                    <Button variant="outline" className="text-xs h-auto py-2">
                        Exportar Clientes
                    </Button>
                    <Button variant="outline" className="text-xs h-auto py-2 col-span-2 border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100">
                        Exportar Relatórios (JSON)
                    </Button>
                </div>
            </div>

            <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm space-y-4">
                <h3 className="font-bold text-gray-900 flex items-center gap-2">
                    <Upload size={20} className="text-orange-600"/> Importação de Dados
                </h3>
                <p className="text-sm text-gray-600">Importe listas de cadastro para popular o aplicativo rapidamente.</p>
                
                <div className="border border-dashed border-gray-300 rounded-lg p-4 text-center bg-gray-50">
                    <p className="text-xs font-medium text-gray-500 mb-2">Arraste arquivos .CSV ou JSON aqui</p>
                    <Button variant="secondary" className="text-xs py-2 w-auto mx-auto">
                        Selecionar Arquivo
                    </Button>
                </div>
                <div className="space-y-2 mt-2">
                     <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-gray-400"></div>
                        <span className="text-xs text-gray-500">Cadastro de Colaboradores (Hierarquia)</span>
                     </div>
                     <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-gray-400"></div>
                        <span className="text-xs text-gray-500">Base de Clientes</span>
                     </div>
                </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};