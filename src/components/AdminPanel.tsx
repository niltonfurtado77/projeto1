import React, { useState } from 'react';
import { UserPlus, Edit2, Trash2, Shield, Settings, History, Lock, Users, X, Check, Search, Filter, Download, Activity, Database, Globe, Cpu, AlertCircle } from 'lucide-react';
import { USERS } from '../constants';
import { cn, getInitials } from '../lib/utils';
import { User } from '../types';
import { supabaseService } from '../services/supabaseService';
import { motion, AnimatePresence } from 'motion/react';

type AdminSubPage = 'users' | 'roles' | 'system' | 'audit' | 'blockchain';

interface AdminPanelProps {
  users: User[];
  onUpdateUsers: (users: User[]) => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ users, onUpdateUsers }) => {
  const [activeSubPage, setActiveSubPage] = useState<AdminSubPage>('users');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [userToDelete, setUserToDelete] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'warning' | 'error', text: string } | null>(null);
  
  // Roles state
  const [roles, setRoles] = useState([
    { 
      id: 'admin',
      name: 'Administrator', 
      count: 2, 
      color: 'bg-purple-500',
      perms: ['Full System Access', 'User Management', 'Financial Records', 'Security Config']
    },
    { 
      id: 'operator',
      name: 'Operator', 
      count: 12, 
      color: 'bg-blue-500',
      perms: ['Fleet Tracking', 'Route Optimization', 'Inventory Management', 'Basic Analytics']
    },
    { 
      id: 'viewer',
      name: 'Viewer', 
      count: 45, 
      color: 'bg-slate-500',
      perms: ['Read-only Dashboard', 'Shipment Status', 'Public Reports']
    }
  ]);
  const [editingRole, setEditingRole] = useState<any | null>(null);

  // System Settings state
  const [systemSettings, setSystemSettings] = useState({
    platformName: 'MarineLogic Global',
    supportEmail: 'support@marinelogic.com',
    currency: 'USD ($)',
    timezone: 'UTC (GMT+0)'
  });

  // Audit Logs state & filter
  const [auditSearch, setAuditSearch] = useState('');
  const auditLogs = [
    { time: '2026-03-16 15:20:45', user: 'Admin (Nelson)', action: 'Updated System Settings', ip: '192.168.1.45' },
    { time: '2026-03-16 14:12:10', user: 'Admin (Nelson)', action: 'Created User: Sarah Jenkins', ip: '192.168.1.45' },
    { time: '2026-03-16 12:05:33', user: 'System', action: 'Smart Contract Executed: ML-77821', ip: 'Internal' },
    { time: '2026-03-16 10:30:15', user: 'Operator (Jenkins)', action: 'Modified Route: Santos -> Shanghai', ip: '10.0.0.12' },
    { time: '2026-03-16 09:15:00', user: 'Admin (Nelson)', action: 'Login Successful', ip: '192.168.1.45' }
  ];

  const filteredAuditLogs = auditLogs.filter(log => 
    log.user.toLowerCase().includes(auditSearch.toLowerCase()) ||
    log.action.toLowerCase().includes(auditSearch.toLowerCase()) ||
    log.ip.toLowerCase().includes(auditSearch.toLowerCase())
  );

  // Blockchain state
  const [isRefreshingBlockchain, setIsRefreshingBlockchain] = useState(false);
  const [blockchainStats, setBlockchainStats] = useState([
    { label: 'Node Status', value: 'Healthy', icon: Activity, color: 'text-green-500' },
    { label: 'Network Hashrate', value: '45.2 TH/s', icon: Cpu, color: 'text-blue-500' },
    { label: 'Total Blocks', value: '1,452,891', icon: Database, color: 'text-purple-500' },
    { label: 'Active Nodes', value: '128', icon: Globe, color: 'text-orange-500' }
  ]);

  const refreshBlockchain = () => {
    setIsRefreshingBlockchain(true);
    setTimeout(() => {
      setBlockchainStats(prev => prev.map(stat => {
        if (stat.label === 'Total Blocks') {
          return { ...stat, value: (parseInt(stat.value.replace(/,/g, '')) + Math.floor(Math.random() * 5)).toLocaleString() };
        }
        if (stat.label === 'Network Hashrate') {
          return { ...stat, value: (45 + Math.random()).toFixed(1) + ' TH/s' };
        }
        return stat;
      }));
      setIsRefreshingBlockchain(false);
    }, 1000);
  };
  
  // Form state
  const [formData, setFormData] = useState<Partial<User>>({
    name: '',
    email: '',
    role: 'Viewer',
    status: 'Active'
  });

  const handleOpenModal = (user?: User) => {
    setError(null);
    if (user) {
      setEditingUser(user);
      setFormData(user);
    } else {
      setEditingUser(null);
      setFormData({
        name: '',
        email: '',
        role: 'Viewer',
        status: 'Active'
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingUser(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    
    if (!formData.name || !formData.email) return;

    setIsSubmitting(true);
    try {
      if (editingUser) {
        const { data: updatedUser, error: updateError } = await supabaseService.updateUser(editingUser.id, {
          ...formData,
          initials: getInitials(formData.name!)
        });

        if (updatedUser) {
          onUpdateUsers(users.map(u => u.id === editingUser.id ? updatedUser : u));
          setStatusMessage({ type: 'success', text: 'Utilizador atualizado com sucesso!' });
          handleCloseModal();
        } else {
          // Fallback for mock users or connection issues
          const fallbackUser = { 
            ...editingUser, 
            ...formData, 
            initials: getInitials(formData.name!) 
          } as User;
          onUpdateUsers(users.map(u => u.id === editingUser.id ? fallbackUser : u));
          setStatusMessage({ 
            type: 'warning', 
            text: `Atualizado localmente (${updateError || 'Erro de sincronização'}).` 
          });
          handleCloseModal();
          console.warn('User updated locally only. Database sync failed:', updateError);
        }
      } else {
        const { id, created_at, ...userData } = formData as User;
        const { data: newUser, error: createError } = await supabaseService.createUser({
          ...userData,
          initials: getInitials(formData.name!)
        });

        if (newUser) {
          onUpdateUsers([newUser, ...users]);
          setStatusMessage({ type: 'success', text: 'Utilizador criado com sucesso!' });
          handleCloseModal();
        } else {
          // Fallback
          const fallbackUser: User = {
            id: Math.random().toString(36).substr(2, 9),
            name: formData.name!,
            email: formData.email!,
            role: formData.role as User['role'],
            status: formData.status as User['status'],
            initials: getInitials(formData.name!)
          };
          onUpdateUsers([fallbackUser, ...users]);
          setStatusMessage({ 
            type: 'warning', 
            text: `Criado localmente (${createError || 'Erro de sincronização'}).` 
          });
          handleCloseModal();
          console.warn('User created locally only. Database sync failed:', createError);
        }
      }
      
      // Clear status message after 5 seconds
      setTimeout(() => setStatusMessage(null), 5000);
    } catch (err) {
      setError('Ocorreu um erro inesperado.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const confirmDelete = async () => {
    if (userToDelete) {
      const { success, error: deleteError } = await supabaseService.deleteUser(userToDelete);
      if (success) {
        onUpdateUsers(users.filter(u => u.id !== userToDelete));
        setStatusMessage({ type: 'success', text: 'Utilizador removido com sucesso!' });
      } else {
        // Fallback
        onUpdateUsers(users.filter(u => u.id !== userToDelete));
        setStatusMessage({ 
          type: 'warning', 
          text: `Removido localmente (${deleteError || 'Erro de sincronização'}).` 
        });
        console.warn('User deleted locally only. Database sync failed:', deleteError);
      }
      setUserToDelete(null);
      setTimeout(() => setStatusMessage(null), 5000);
    }
  };

  const renderUsersPage = () => (
    <div className="mx-auto max-w-6xl">
      {statusMessage && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className={cn(
            "mb-6 p-4 rounded-xl border flex items-center gap-3 font-bold text-sm",
            statusMessage.type === 'success' ? "bg-green-50 border-green-100 text-green-700" :
            statusMessage.type === 'warning' ? "bg-amber-50 border-amber-100 text-amber-700" :
            "bg-red-50 border-red-100 text-red-700"
          )}
        >
          {statusMessage.type === 'warning' && <AlertCircle className="size-5" />}
          {statusMessage.type === 'success' && <Check className="size-5" />}
          {statusMessage.text}
        </motion.div>
      )}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-navy">User Management</h1>
          <p className="mt-1 text-slate-500">Oversee platform access and assign maritime logistics credentials.</p>
        </div>
        <button 
          onClick={() => handleOpenModal()}
          className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all"
        >
          <UserPlus className="size-4" /> Add New User
        </button>
      </div>

      <div className="mb-10 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-600">
            <tr>
              <th className="px-6 py-4 font-semibold uppercase tracking-wider">User Profile</th>
              <th className="px-6 py-4 font-semibold uppercase tracking-wider">Access Role</th>
              <th className="px-6 py-4 font-semibold uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 font-semibold uppercase tracking-wider text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {users.map((user) => (
              <tr key={user.id} className="hover:bg-slate-50/50">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                      {user.initials}
                    </div>
                    <div>
                      <p className="font-semibold text-navy">{user.name}</p>
                      <p className="text-xs text-slate-500">{user.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={cn(
                    "inline-flex items-center rounded-md px-2 py-1 text-xs font-bold ring-1 ring-inset",
                    user.role === 'Admin' ? "bg-purple-50 text-purple-700 ring-purple-600/10" :
                    user.role === 'Operator' ? "bg-blue-50 text-blue-700 ring-blue-600/10" :
                    "bg-slate-100 text-slate-700 ring-slate-600/10"
                  )}>
                    {user.role}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={cn(
                    "inline-flex items-center gap-1.5",
                    user.status === 'Active' ? "text-green-600" : "text-slate-400"
                  )}>
                    <span className={cn("h-1.5 w-1.5 rounded-full", user.status === 'Active' ? "bg-green-600" : "bg-slate-400")} />
                    {user.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end gap-2">
                    <button 
                      onClick={() => handleOpenModal(user)}
                      className="p-1 text-slate-400 hover:text-primary transition-colors"
                    >
                      <Edit2 className="size-4" />
                    </button>
                    <button 
                      onClick={() => setUserToDelete(user.id)}
                      className="p-1 text-slate-400 hover:text-red-500 transition-colors"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="mb-4 text-lg font-bold text-navy">Site Functions Control</h3>
          <div className="space-y-4">
            {[
              { title: 'AI Route Optimization', desc: 'Enable predictive analytics for fuel efficiency.', active: true },
              { title: 'Live Blockchain Feed', desc: 'Display real-time smart contract updates.', active: true },
              { title: 'External API Access', desc: 'Allow third-party logistics integration.', active: false }
            ].map((func) => (
              <div key={func.title} className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold">{func.title}</p>
                  <p className="text-xs text-slate-500">{func.desc}</p>
                </div>
                <label className="relative inline-flex cursor-pointer items-center">
                  <input type="checkbox" className="peer sr-only" defaultChecked={func.active} />
                  <div className="h-6 w-11 rounded-full bg-slate-200 after:absolute after:left-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:bg-white after:transition-all after:content-[''] peer-checked:bg-primary peer-checked:after:translate-x-full" />
                </label>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="mb-4 text-lg font-bold text-navy">Role Access Control</h3>
          <div className="space-y-3">
            {[
              { label: 'Dashboard Analytics', roles: ['Admin', 'Op'] },
              { label: 'Smart Contract Execution', roles: ['Admin'] },
              { label: 'Fleet Map View', roles: ['Admin', 'Op', 'View'] },
              { label: 'Billing & Invoicing', roles: ['Admin'] }
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between rounded-lg bg-slate-50 p-3">
                <span className="text-sm font-medium">{item.label}</span>
                <div className="flex gap-2">
                  {item.roles.map(r => (
                    <span key={r} className="text-[10px] font-bold uppercase text-primary bg-primary/10 px-1.5 py-0.5 rounded">{r}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderRolesPage = () => (
    <div className="mx-auto max-w-6xl">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-navy">Roles & Permissions</h1>
        <p className="mt-1 text-slate-500">Define access levels and fine-grained permissions for platform roles.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {roles.map((role) => (
          <div key={role.name} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-6">
              <div className={cn("size-10 rounded-xl flex items-center justify-center text-white", role.color)}>
                <Shield className="size-5" />
              </div>
              <span className="text-xs font-bold text-slate-400 uppercase">{role.count} Users</span>
            </div>
            <h3 className="text-xl font-bold text-navy mb-4">{role.name}</h3>
            <div className="space-y-2 mb-6">
              {role.perms.map(p => (
                <div key={p} className="flex items-center gap-2 text-sm text-slate-600">
                  <Check className="size-4 text-green-500" /> {p}
                </div>
              ))}
            </div>
            <button 
              onClick={() => setEditingRole(role)}
              className="w-full py-2 border border-slate-200 rounded-lg text-sm font-bold text-slate-600 hover:bg-slate-50 transition-colors"
            >
              Edit Permissions
            </button>
          </div>
        ))}
      </div>
    </div>
  );

  const renderSystemPage = () => (
    <div className="mx-auto max-w-6xl">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-navy">System Settings</h1>
        <p className="mt-1 text-slate-500">Configure global platform parameters and integration endpoints.</p>
      </div>

      <div className="space-y-6">
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
          <div className="p-6 border-b border-slate-100">
            <h3 className="text-lg font-bold text-navy">General Configuration</h3>
          </div>
          <div className="p-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-navy">Platform Name</label>
                <input 
                  type="text" 
                  value={systemSettings.platformName} 
                  onChange={(e) => setSystemSettings({...systemSettings, platformName: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:border-primary" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-navy">Support Email</label>
                <input 
                  type="email" 
                  value={systemSettings.supportEmail} 
                  onChange={(e) => setSystemSettings({...systemSettings, supportEmail: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:border-primary" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-navy">Default Currency</label>
                <select 
                  value={systemSettings.currency}
                  onChange={(e) => setSystemSettings({...systemSettings, currency: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:border-primary"
                >
                  <option>USD ($)</option>
                  <option>EUR (€)</option>
                  <option>BRL (R$)</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-navy">Timezone</label>
                <select 
                  value={systemSettings.timezone}
                  onChange={(e) => setSystemSettings({...systemSettings, timezone: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:border-primary"
                >
                  <option>UTC (GMT+0)</option>
                  <option>Brasília (GMT-3)</option>
                  <option>New York (GMT-5)</option>
                </select>
              </div>
            </div>
            <div className="flex justify-end">
              <button className="bg-primary text-white px-6 py-2 rounded-xl font-bold shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all">
                Save Changes
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <h3 className="text-lg font-bold text-navy">API & Integrations</h3>
            <button className="text-sm font-bold text-primary hover:underline">Regenerate Keys</button>
          </div>
          <div className="p-6 space-y-4">
            {[
              { label: 'Blockchain Gateway API', key: 'pk_live_************************4a2b', status: 'Connected' },
              { label: 'IoT Satellite Feed', key: 'sk_test_************************9f8e', status: 'Active' },
              { label: 'Global Port Authority Sync', key: 'auth_************************1c3d', status: 'Standby' }
            ].map((api) => (
              <div key={api.label} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100">
                <div>
                  <p className="text-sm font-bold text-navy">{api.label}</p>
                  <code className="text-xs text-slate-400">{api.key}</code>
                </div>
                <span className="px-2 py-1 rounded-full bg-green-100 text-green-700 text-[10px] font-black uppercase tracking-wider">
                  {api.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderAuditPage = () => (
    <div className="mx-auto max-w-6xl">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-navy">Audit Logs</h1>
          <p className="mt-1 text-slate-500">Immutable record of all administrative actions and system events.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-bold text-slate-600 hover:bg-slate-50">
          <Download className="size-4" /> Export CSV
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search logs by user, action or IP..." 
              value={auditSearch}
              onChange={(e) => setAuditSearch(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-lg pl-10 pr-4 py-2 text-sm outline-none focus:border-primary" 
            />
          </div>
          <button className="flex items-center gap-2 px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-600">
            <Filter className="size-4" /> Filter
          </button>
        </div>
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-600">
            <tr>
              <th className="px-6 py-4 font-semibold uppercase tracking-wider">Timestamp</th>
              <th className="px-6 py-4 font-semibold uppercase tracking-wider">User</th>
              <th className="px-6 py-4 font-semibold uppercase tracking-wider">Action</th>
              <th className="px-6 py-4 font-semibold uppercase tracking-wider">IP Address</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {filteredAuditLogs.length > 0 ? filteredAuditLogs.map((log, i) => (
              <tr key={i} className="hover:bg-slate-50/50">
                <td className="px-6 py-4 text-slate-500 font-mono text-xs">{log.time}</td>
                <td className="px-6 py-4 font-semibold text-navy">{log.user}</td>
                <td className="px-6 py-4 text-slate-600">{log.action}</td>
                <td className="px-6 py-4 text-slate-400 text-xs">{log.ip}</td>
              </tr>
            )) : (
              <tr>
                <td colSpan={4} className="px-6 py-10 text-center text-slate-400">
                  No logs found matching your search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderBlockchainPage = () => (
    <div className="mx-auto max-w-6xl">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-navy">Blockchain Security</h1>
          <p className="mt-1 text-slate-500">Monitor distributed ledger health and cryptographic integrity.</p>
        </div>
        <button 
          onClick={refreshBlockchain}
          disabled={isRefreshingBlockchain}
          className={cn(
            "flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all",
            isRefreshingBlockchain && "opacity-50 cursor-not-allowed"
          )}
        >
          <Activity className={cn("size-4", isRefreshingBlockchain && "animate-spin")} /> 
          {isRefreshingBlockchain ? 'Refreshing...' : 'Refresh Network'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        {blockchainStats.map((stat) => (
          <div key={stat.label} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className={cn("p-2 rounded-lg bg-slate-50", stat.color)}>
                <stat.icon className="size-5" />
              </div>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Live</span>
            </div>
            <p className="text-slate-500 text-xs font-bold uppercase mb-1">{stat.label}</p>
            <p className="text-2xl font-black text-navy">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
          <div className="p-6 border-b border-slate-100">
            <h3 className="text-lg font-bold text-navy">Smart Contract Health</h3>
          </div>
          <div className="p-6 space-y-4">
            {[
              { name: 'Cargo_Tracking_v4', status: 'Operational', uptime: '99.99%' },
              { name: 'Payment_Settlement_v2', status: 'Operational', uptime: '100%' },
              { name: 'Identity_Validator_v1', status: 'Maintenance', uptime: '98.5%' }
            ].map((contract) => (
              <div key={contract.name} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100">
                <div>
                  <p className="text-sm font-bold text-navy">{contract.name}</p>
                  <p className="text-xs text-slate-400">Uptime: {contract.uptime}</p>
                </div>
                <div className="flex items-center gap-2">
                  <div className={cn("size-2 rounded-full", contract.status === 'Operational' ? 'bg-green-500' : 'bg-yellow-500')} />
                  <span className="text-xs font-bold text-slate-600">{contract.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-red-50 rounded-lg">
              <AlertCircle className="size-5 text-red-500" />
            </div>
            <h3 className="text-lg font-bold text-navy">Security Alerts</h3>
          </div>
          <div className="space-y-4">
            {[
              { msg: 'Unusual node activity detected in Singapore cluster.', time: '2h ago', severity: 'Medium' },
              { msg: 'Cryptographic signature mismatch on block #1,452,880.', time: '5h ago', severity: 'High' },
              { msg: 'New node joining request from unauthorized IP.', time: '1d ago', severity: 'Low' }
            ].map((alert, i) => (
              <div key={i} className="flex gap-4 p-3 rounded-xl hover:bg-slate-50 transition-colors">
                <div className={cn(
                  "mt-1 size-2 rounded-full shrink-0",
                  alert.severity === 'High' ? 'bg-red-500' : alert.severity === 'Medium' ? 'bg-yellow-500' : 'bg-blue-500'
                )} />
                <div>
                  <p className="text-sm font-medium text-navy">{alert.msg}</p>
                  <p className="text-xs text-slate-400">{alert.time} • Severity: {alert.severity}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex flex-1 min-h-0">
      {/* Sidebar */}
      <aside className="w-64 border-r border-slate-200 bg-white p-4 hidden lg:block overflow-y-auto">
        <div className="flex flex-col gap-1">
          {[
            { id: 'users', icon: Users, label: 'User Management' },
            { id: 'roles', icon: Shield, label: 'Roles & Permissions' },
            { id: 'system', icon: Settings, label: 'System Settings' },
            { id: 'audit', icon: History, label: 'Audit Logs' },
            { id: 'blockchain', icon: Lock, label: 'Blockchain Security' }
          ].map((item) => (
            <button 
              key={item.id} 
              onClick={() => setActiveSubPage(item.id as AdminSubPage)}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all",
                activeSubPage === item.id 
                  ? "bg-primary/10 text-primary font-bold shadow-sm" 
                  : "text-slate-600 hover:bg-slate-50"
              )}
            >
              <item.icon className="size-4" /> {item.label}
            </button>
          ))}
        </div>
        <div className="mt-8 border-t border-slate-200 pt-8">
          <p className="px-3 text-xs font-bold uppercase tracking-wider text-slate-400">Environment</p>
          <div className="mt-4 flex items-center gap-3 px-3">
            <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></div>
            <span className="text-sm font-medium">Production Node v2.4</span>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto bg-slate-50/30">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSubPage}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {activeSubPage === 'users' && renderUsersPage()}
            {activeSubPage === 'roles' && renderRolesPage()}
            {activeSubPage === 'system' && renderSystemPage()}
            {activeSubPage === 'audit' && renderAuditPage()}
            {activeSubPage === 'blockchain' && renderBlockchainPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* User Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleCloseModal}
              className="absolute inset-0 bg-navy/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden"
            >
              <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <h2 className="text-xl font-bold text-navy">
                  {editingUser ? 'Editar Utilizador' : 'Novo Utilizador'}
                </h2>
                <button onClick={handleCloseModal} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                  <X className="size-5 text-slate-400" />
                </button>
              </div>
              
              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                {error && (
                  <div className="p-3 bg-red-50 border border-red-100 text-red-600 text-xs font-bold rounded-xl">
                    {error}
                  </div>
                )}
                <div className="space-y-1.5">
                  <label className="text-sm font-bold text-navy">Nome Completo</label>
                  <input 
                    type="text" 
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                    placeholder="Ex: João Silva"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-bold text-navy">E-mail</label>
                  <input 
                    type="email" 
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                    placeholder="joao@empresa.com"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-sm font-bold text-navy">Função</label>
                    <select 
                      value={formData.role}
                      onChange={(e) => setFormData({ ...formData, role: e.target.value as User['role'] })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                    >
                      <option value="Admin">Admin</option>
                      <option value="Operator">Operator</option>
                      <option value="Viewer">Viewer</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-bold text-navy">Estado</label>
                    <select 
                      value={formData.status}
                      onChange={(e) => setFormData({ ...formData, status: e.target.value as User['status'] })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                    >
                      <option value="Active">Ativo</option>
                      <option value="Inactive">Inativo</option>
                    </select>
                  </div>
                </div>

                <div className="pt-4 flex gap-3">
                  <button 
                    type="button"
                    onClick={handleCloseModal}
                    className="flex-1 px-4 py-2.5 border border-slate-200 text-slate-600 font-bold rounded-xl hover:bg-slate-50 transition-all"
                  >
                    Cancelar
                  </button>
                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 px-4 py-2.5 bg-primary text-white font-bold rounded-xl shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <Activity className="size-4 animate-spin" />
                    ) : (
                      <Check className="size-4" />
                    )}
                    {editingUser ? 'Guardar' : 'Criar'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {userToDelete && (
          <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setUserToDelete(null)}
              className="absolute inset-0 bg-navy/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-sm bg-white rounded-2xl shadow-2xl p-6 text-center"
            >
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-100 mb-4">
                <Trash2 className="h-6 w-6 text-red-600" />
              </div>
              <h3 className="text-lg font-bold text-navy mb-2">Confirmar Remoção</h3>
              <p className="text-slate-500 text-sm mb-6">
                Tem certeza que deseja remover este utilizador? Esta ação não pode ser desfeita.
              </p>
              <div className="flex gap-3">
                <button 
                  onClick={() => setUserToDelete(null)}
                  className="flex-1 px-4 py-2 text-slate-600 font-bold rounded-xl border border-slate-200 hover:bg-slate-50 transition-all"
                >
                  Cancelar
                </button>
                <button 
                  onClick={confirmDelete}
                  className="flex-1 px-4 py-2 bg-red-600 text-white font-bold rounded-xl hover:bg-red-700 transition-all shadow-lg shadow-red-200"
                >
                  Remover
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {editingRole && (
          <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setEditingRole(null)}
              className="absolute inset-0 bg-navy/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden"
            >
              <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <h2 className="text-xl font-bold text-navy">Edit Role: {editingRole.name}</h2>
                <button onClick={() => setEditingRole(null)} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                  <X className="size-5 text-slate-400" />
                </button>
              </div>
              <div className="p-6 space-y-4">
                <p className="text-sm text-slate-500 mb-4">Select the permissions assigned to this role. Changes take effect immediately for all associated users.</p>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    'Full System Access', 'User Management', 'Financial Records', 'Security Config',
                    'Fleet Tracking', 'Route Optimization', 'Inventory Management', 'Basic Analytics',
                    'Read-only Dashboard', 'Shipment Status', 'Public Reports', 'API Key Management'
                  ].map(perm => (
                    <label key={perm} className="flex items-center gap-3 p-3 rounded-xl border border-slate-100 hover:bg-slate-50 cursor-pointer transition-colors">
                      <input 
                        type="checkbox" 
                        defaultChecked={editingRole.perms.includes(perm)}
                        className="rounded border-slate-300 text-primary focus:ring-primary" 
                      />
                      <span className="text-sm font-medium text-slate-700">{perm}</span>
                    </label>
                  ))}
                </div>
                <div className="pt-6 flex gap-3">
                  <button 
                    onClick={() => setEditingRole(null)}
                    className="flex-1 px-4 py-2.5 border border-slate-200 text-slate-600 font-bold rounded-xl hover:bg-slate-50 transition-all"
                  >
                    Cancel
                  </button>
                  <button 
                    onClick={() => setEditingRole(null)}
                    className="flex-1 px-4 py-2.5 bg-primary text-white font-bold rounded-xl shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all"
                  >
                    Save Permissions
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
