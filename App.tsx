import React, { useState } from 'react';
import { Visit, Screen, VisitStatus } from './types';
import { MOCK_VISITS } from './constants';
import { LoginScreen } from './views/LoginScreen';
import { Dashboard } from './views/Dashboard';
import { NewVisitForm } from './views/NewVisitForm';
import { VisitDetails } from './views/VisitDetails';
import { SettingsScreen } from './views/SettingsScreen';
import { ApprovalScreen } from './views/ApprovalScreen';
import { useAuth } from './src/contexts/AuthContext';
import { Plus, Grid, List, Calendar, Settings, ChevronLeft, LogOut, Users } from 'lucide-react';

// Sidebar Item Component for Desktop
const SidebarItem = ({ icon, label, active, onClick }: { icon: React.ReactNode, label: string, active: boolean, onClick: () => void }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all mb-1 ${active ? 'bg-blue-50 text-blue-600 font-bold shadow-sm' : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
      }`}
  >
    {React.cloneElement(icon as React.ReactElement<any>, { size: 22, strokeWidth: active ? 2.5 : 2 })}
    <span className="text-sm font-medium">{label}</span>
  </button>
);

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('LOGIN');
  const [selectedVisit, setSelectedVisit] = useState<Visit | null>(null);
  const { profile } = useAuth();

  // Navigation State
  const [activeTab, setActiveTab] = useState<'painel' | 'visitas' | 'agenda' | 'ajustes' | 'aprovacao'>('painel');

  const handleLogin = () => {
    setCurrentScreen('DASHBOARD');
  };

  const handleVisitClick = (visit: Visit) => {
    setSelectedVisit(visit);
    setCurrentScreen('VISIT_DETAILS');
  };

  const handleNewVisit = () => {
    setCurrentScreen('NEW_VISIT');
  };

  const handleBack = () => {
    if (currentScreen === 'NEW_VISIT' || currentScreen === 'VISIT_DETAILS' || currentScreen === 'SETTINGS' || currentScreen === 'APPROVAL') {
      setCurrentScreen('DASHBOARD');
      setActiveTab('painel');
      setSelectedVisit(null);
    }
  };

  const handleTabChange = (tab: typeof activeTab) => {
    setActiveTab(tab);
    if (tab === 'ajustes') {
      setCurrentScreen('SETTINGS');
    } else if (tab === 'aprovacao') {
      setCurrentScreen('APPROVAL');
    } else if (tab === 'painel') {
      setCurrentScreen('DASHBOARD');
    } else {
      // Placeholder for other tabs if they existed
      setCurrentScreen('DASHBOARD');
    }
  };

  // Render Header based on screen
  const renderHeader = () => {
    if (currentScreen === 'LOGIN') return null;

    // On Settings screen inside desktop layout, we might want a different header behavior, 
    // but for consistency we keep the mobile-like header on mobile, and a simpler one on desktop.

    let title = '';
    let rightAction = null;
    let showBack = false;

    switch (currentScreen) {
      case 'DASHBOARD':
        title = 'Painel de Visitas';
        rightAction = (
          <button onClick={handleNewVisit} className="text-blue-600 hover:bg-blue-50 p-2 rounded-full transition-colors flex items-center gap-2 group">
            <span className="hidden md:inline text-sm font-bold group-hover:underline">Nova Visita</span>
            <div className="bg-blue-600 text-white rounded-full p-1 group-hover:bg-blue-700">
              <Plus size={20} />
            </div>
          </button>
        );
        showBack = false; // Is root
        break;
      case 'NEW_VISIT':
        title = 'Cadastro de Nova Visita';
        rightAction = (
          <button onClick={handleBack} className="text-blue-600 font-medium text-sm hover:underline">
            Salvar
          </button>
        );
        showBack = true;
        break;
      case 'VISIT_DETAILS':
        title = 'Detalhes da Visita';
        rightAction = (
          <button className="text-blue-600 font-medium text-sm hover:underline">
            Editar
          </button>
        );
        showBack = true;
        break;
      case 'SETTINGS':
        title = 'Configurações';
        break;
      case 'APPROVAL':
        title = 'Aprovações';
        break;
    }

    return (
      <header className="bg-white h-16 border-b border-gray-200 flex items-center justify-between px-6 sticky top-0 z-30 shrink-0">
        <div className="flex items-center gap-4 w-1/3">
          {showBack ? (
            <button onClick={handleBack} className="p-2 -ml-2 text-gray-600 hover:bg-gray-100 rounded-full transition-colors flex items-center gap-2">
              <ChevronLeft size={24} />
              <span className="hidden md:inline text-sm font-medium">Voltar</span>
            </button>
          ) : (
            <div className="md:hidden w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
            </div>
          )}
        </div>

        <h1 className="text-lg font-bold text-gray-900 w-1/3 text-center truncate">{title}</h1>

        <div className="flex justify-end w-1/3">
          {rightAction}
        </div>
      </header>
    );
  };

  // Render Sidebar for Desktop
  const renderSidebar = () => {
    if (currentScreen === 'LOGIN') return null;

    return (
      <aside className="hidden md:flex flex-col w-64 bg-white border-r border-gray-200 h-full shrink-0 z-40">
        <div className="p-6 border-b border-gray-100 flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white shadow-lg shadow-blue-500/30">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
          </div>
          <div>
            <h1 className="text-lg font-bold text-gray-900 leading-none tracking-tight">ConstruRelat</h1>
            <span className="text-[10px] font-medium text-gray-400 uppercase tracking-widest">Enterprise</span>
          </div>
        </div>

        <nav className="flex-1 p-4 overflow-y-auto">
          <div className="mb-6">
            <p className="px-4 text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Menu Principal</p>
            <SidebarItem icon={<Grid />} label="Painel" active={activeTab === 'painel'} onClick={() => handleTabChange('painel')} />
            <SidebarItem icon={<List />} label="Minhas Visitas" active={activeTab === 'visitas'} onClick={() => handleTabChange('visitas')} />
            <SidebarItem icon={<Calendar />} label="Agenda" active={activeTab === 'agenda'} onClick={() => handleTabChange('agenda')} />
            {(profile?.role === 'Administrador' || profile?.role === 'Diretor' || profile?.role?.includes('Gerente')) && (
              <SidebarItem icon={<Users />} label="Aprovações" active={activeTab === 'aprovacao'} onClick={() => handleTabChange('aprovacao')} />
            )}
          </div>

          <div>
            <p className="px-4 text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Sistema</p>
            <SidebarItem icon={<Settings />} label="Configurações" active={activeTab === 'ajustes'} onClick={() => handleTabChange('ajustes')} />
          </div>
        </nav>

        <div className="p-4 border-t border-gray-100">
          <button
            onClick={() => setCurrentScreen('LOGIN')}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 transition-all"
          >
            <LogOut size={20} />
            <span className="text-sm font-medium">Sair da Conta</span>
          </button>
        </div>
      </aside>
    );
  };

  // Render Bottom Navigation (Mobile Only)
  const renderBottomNav = () => {
    if (currentScreen === 'LOGIN' || currentScreen === 'NEW_VISIT' || currentScreen === 'VISIT_DETAILS') return null;

    return (
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 pb-safe pt-2 px-6 flex justify-between items-center z-40">
        <button
          onClick={() => handleTabChange('painel')}
          className={`flex flex-col items-center gap-1 min-w-[60px] ${activeTab === 'painel' ? 'text-blue-600' : 'text-gray-400'}`}
        >
          <Grid size={24} strokeWidth={activeTab === 'painel' ? 2.5 : 2} />
          <span className="text-[10px] font-medium">Painel</span>
        </button>
        <button
          onClick={() => handleTabChange('visitas')}
          className={`flex flex-col items-center gap-1 min-w-[60px] ${activeTab === 'visitas' ? 'text-blue-600' : 'text-gray-400'}`}
        >
          <List size={24} strokeWidth={activeTab === 'visitas' ? 2.5 : 2} />
          <span className="text-[10px] font-medium">Visitas</span>
        </button>
        <button
          onClick={() => handleTabChange('agenda')}
          className={`flex flex-col items-center gap-1 min-w-[60px] ${activeTab === 'agenda' ? 'text-blue-600' : 'text-gray-400'}`}
        >
          <Calendar size={24} strokeWidth={activeTab === 'agenda' ? 2.5 : 2} />
          <span className="text-[10px] font-medium">Agenda</span>
        </button>
        <button
          onClick={() => handleTabChange('ajustes')}
          className={`flex flex-col items-center gap-1 min-w-[60px] ${activeTab === 'ajustes' ? 'text-blue-600' : 'text-gray-400'}`}
        >
          <Settings size={24} strokeWidth={activeTab === 'ajustes' ? 2.5 : 2} />
          <span className="text-[10px] font-medium">Ajustes</span>
        </button>
      </nav>
    );
  };

  if (currentScreen === 'LOGIN') {
    return (
      <div className="bg-gray-100 min-h-screen font-sans text-gray-900 flex justify-center items-center">
        <div className="w-full max-w-md bg-white shadow-2xl rounded-2xl overflow-hidden min-h-[600px] flex flex-col">
          <LoginScreen onLogin={handleLogin} />
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 h-screen font-sans text-gray-900 flex overflow-hidden">
      {renderSidebar()}

      <div className="flex-1 flex flex-col h-full relative overflow-hidden w-full">
        {renderHeader()}

        <main className="flex-1 overflow-hidden relative flex flex-col">
          {currentScreen === 'DASHBOARD' && (
            <Dashboard
              visits={MOCK_VISITS}
              onVisitClick={handleVisitClick}
              onNewVisit={handleNewVisit}
            />
          )}

          {currentScreen === 'NEW_VISIT' && (
            <div className="h-full overflow-y-auto bg-gray-50 flex justify-center">
              <div className="w-full max-w-3xl bg-white shadow-sm md:my-6 md:rounded-xl md:border md:border-gray-200 h-fit min-h-full md:min-h-0">
                <NewVisitForm
                  onSave={handleBack}
                  onCancel={handleBack}
                />
              </div>
            </div>
          )}

          {currentScreen === 'VISIT_DETAILS' && selectedVisit && (
            <div className="h-full overflow-y-auto bg-gray-50 flex justify-center">
              <div className="w-full max-w-3xl bg-white shadow-sm md:my-6 md:rounded-xl md:border md:border-gray-200 h-fit min-h-full md:min-h-0">
                <VisitDetails
                  visit={selectedVisit}
                  onEdit={() => { }}
                />
              </div>
            </div>
          )}

          {currentScreen === 'SETTINGS' && (
            <div className="h-full overflow-y-auto bg-gray-50 flex justify-center">
              <div className="w-full max-w-4xl bg-white shadow-sm md:my-6 md:rounded-xl md:border md:border-gray-200 h-fit min-h-full md:min-h-0 flex flex-col">
                <SettingsScreen />
              </div>
            </div>
          )}

          {currentScreen === 'APPROVAL' && (
            <div className="h-full overflow-y-auto bg-gray-50 flex justify-center">
              <div className="w-full max-w-4xl bg-white shadow-sm md:my-6 md:rounded-xl md:border md:border-gray-200 h-fit min-h-full md:min-h-0 flex flex-col">
                <ApprovalScreen />
              </div>
            </div>
          )}
        </main>

        {renderBottomNav()}
      </div>
    </div>
  );
}