import React, { useEffect, useState } from 'react';
import { supabase } from '../src/lib/supabase';
import { User } from '../types';
import { useAuth } from '../src/contexts/AuthContext';
import { Check, X, User as UserIcon, Shield } from 'lucide-react';

export const ApprovalScreen = () => {
    const { profile } = useAuth();
    const [pendingUsers, setPendingUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchPendingUsers();
    }, [profile]);

    const fetchPendingUsers = async () => {
        if (!profile) return;

        let query = supabase
            .from('profiles')
            .select('id, name:full_name, email, role, hierarchy, status')
            .eq('status', 'pendente');

        if (profile.role !== 'Administrador') {
            query = query.eq('hierarchy', profile.hierarchy);
        }

        const { data, error } = await query;
        if (data) setPendingUsers(data as unknown as User[]);
        setLoading(false);
    };

    const handleApprove = async (userId: string) => {
        await supabase.from('profiles').update({ status: 'aprovado' }).eq('id', userId);
        fetchPendingUsers();
    };

    const handleReject = async (userId: string) => {
        await supabase.from('profiles').update({ status: 'rejeitado' }).eq('id', userId);
        fetchPendingUsers();
    };

    if (loading) return <div className="p-6">Carregando...</div>;

    return (
        <div className="p-6 max-w-4xl mx-auto">
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900">Aprovação de Usuários</h1>
                <p className="text-gray-500">Gerencie as solicitações de cadastro pendentes.</p>
            </div>

            {pendingUsers.length === 0 ? (
                <div className="bg-white rounded-xl p-8 text-center shadow-sm border border-gray-100">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
                        <UserIcon size={32} />
                    </div>
                    <h3 className="text-lg font-medium text-gray-900">Nenhuma solicitação pendente</h3>
                    <p className="text-gray-500">Todas as solicitações foram processadas.</p>
                </div>
            ) : (
                <div className="grid gap-4">
                    {pendingUsers.map(user => (
                        <div key={user.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                                    <UserIcon size={20} />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-900">{user.name}</h3>
                                    <div className="flex flex-col text-sm text-gray-500">
                                        <span>{user.email}</span>
                                        <span className="flex items-center gap-1 mt-1">
                                            <Shield size={12} />
                                            {user.role} • {user.hierarchy}
                                        </span>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <button
                                    onClick={() => user.id && handleReject(user.id)}
                                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                    title="Rejeitar"
                                >
                                    <X size={20} />
                                </button>
                                <button
                                    onClick={() => user.id && handleApprove(user.id)}
                                    className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                                    title="Aprovar"
                                >
                                    <Check size={20} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};
