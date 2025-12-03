import React from 'react';
import { Mail, User, Briefcase, Layers } from 'lucide-react';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { ROLES_LIST, HIERARCHY_LIST } from '../constants';

interface LoginScreenProps {
  onLogin: () => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const [activeTab, setActiveTab] = React.useState<'login' | 'register'>('login');

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 max-w-md mx-auto">
      <div className="w-full mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Relatórios de Campo</h1>
        <p className="text-gray-500 text-sm">Gerencie suas visitas e relatórios com eficiência.</p>
      </div>

      <div className="w-full bg-gray-100 p-1 rounded-xl flex mb-6 shadow-inner">
        <button
          onClick={() => setActiveTab('login')}
          className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all duration-200 ${
            activeTab === 'login' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Login
        </button>
        <button
          onClick={() => setActiveTab('register')}
          className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all duration-200 ${
            activeTab === 'register' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Cadastro
        </button>
      </div>

      <form className="w-full space-y-4" onSubmit={(e) => { e.preventDefault(); onLogin(); }}>
        
        {activeTab === 'register' && (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-300">
            <Input 
              label="Nome Completo" 
              placeholder="Seu nome" 
              icon={<User size={20} />}
              required
            />

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-gray-700">Cargo</label>
              <div className="relative">
                <select 
                    required
                    className="w-full border border-gray-300 rounded-lg py-3 px-4 pl-10 text-gray-800 appearance-none bg-white outline-none focus:ring-2 focus:ring-blue-500 transition-all placeholder-gray-400"
                >
                  <option value="" disabled selected>Selecione seu cargo</option>
                  {ROLES_LIST.map(role => (
                    <option key={role} value={role}>{role}</option>
                  ))}
                </select>
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                    <Briefcase size={20} />
                </div>
                 <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-gray-700">Hierarquia (Gerência)</label>
              <div className="relative">
                <select 
                    required
                    className="w-full border border-gray-300 rounded-lg py-3 px-4 pl-10 text-gray-800 appearance-none bg-white outline-none focus:ring-2 focus:ring-blue-500 transition-all placeholder-gray-400"
                >
                   <option value="" disabled selected>Selecione sua gerência</option>
                  {HIERARCHY_LIST.map(h => (
                    <option key={h} value={h}>{h}</option>
                  ))}
                </select>
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                    <Layers size={20} />
                </div>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                </div>
              </div>
            </div>
          </div>
        )}

        <Input 
          label={activeTab === 'register' ? "E-mail Corporativo" : "E-mail"}
          placeholder="exemplo@empresa.com" 
          icon={<Mail size={20} />}
          type="email"
          required
        />
        
        <div>
            <Input 
            label="Senha" 
            placeholder="••••••••" 
            isPassword
            required
            />
             {activeTab === 'login' && (
                <div className="flex justify-end mt-2">
                    <button type="button" className="text-xs font-medium text-gray-600 hover:text-blue-600 transition-colors">
                        Esqueceu a senha?
                    </button>
                </div>
            )}
        </div>

        <div className="pt-4">
            <Button fullWidth type="submit" className="shadow-lg shadow-blue-500/20">
            {activeTab === 'login' ? 'Acessar Conta' : 'Finalizar Cadastro'}
            </Button>
        </div>
      </form>
      
      <div className="mt-auto pt-8 pb-4">
        <button className="text-xs text-gray-400 hover:text-gray-900 transition-colors">
            Versão 1.0.2 • Termos de Uso
        </button>
      </div>
    </div>
  );
};