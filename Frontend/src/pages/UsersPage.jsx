// src/pages/UsersPage.jsx
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import api from '../api/axios';
import { Search, Plus, Edit2, Trash2, User as UserIcon } from 'lucide-react';
import toast from 'react-hot-toast';

const UsersPage = () => {
  const { t } = useTranslation();

  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', password: '', roles: ['user'] });

  const fetchUsers = async () => {
    try {
      const { data } = await api.get('/admin/users');
      setUsers(data);
    } catch (err) {
      toast.error(t('users.loadError'));
    }
  };

  useEffect(() => { fetchUsers(); }, []);

  const filteredUsers = users.filter(u => {
    const matchesSearch = u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.name.toLowerCase().includes(search.toLowerCase());

    const matchesRole = roleFilter === 'all' || u.roles.includes(roleFilter);

    return matchesSearch && matchesRole;
  });

  const handleOpenModal = (user = null) => {
    if (user) {
      setEditingUser(user);
      setFormData({
        name: user.name,
        email: user.email,
        roles: user.roles,
        password: ''
      });
    } else {
      setEditingUser(null);
      setFormData({
        name: '',
        email: '',
        password: '',
        roles: ['user']
      });
    }

    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingUser) {
        await api.patch(`/admin/users/update/${editingUser._id}`, formData);
        toast.success(t('users.updated'));
      } else {
        await api.post('/auth/register', formData);
        toast.success(t('users.created'));
      }

      setIsModalOpen(false);
      fetchUsers();

    } catch (err) {
      toast.error(err.response?.data?.message || t('users.saveError'));
    }
  };

  const handleDelete = async (id) => {
    if (!confirm(t('users.deleteConfirm'))) return;

    try {
      await api.delete(`/admin/users/delete/${id}`);
      toast.success(t('users.deleted'));
      fetchUsers();
    } catch (err) {
      toast.error(t('users.deleteError'));
    }
  };

  return (
    <div className="p-8">

      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
          <UserIcon className="text-emerald-600" /> {t('users.title')}
        </h1>

        <button
          onClick={() => handleOpenModal()}
          className="flex items-center gap-2 bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition shadow-md"
        >
          <Plus size={18}/> {t('users.add')}
        </button>
      </div>

      <div className="bg-white p-4 rounded-xl shadow-sm mb-6 flex gap-4 border">
        <div className="relative flex-1">

          <Search className="absolute left-3 top-2.5 text-slate-400" size={18}/>

          <input
            type="text"
            placeholder={t('users.search')}
            className="w-full pl-10 pr-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-emerald-500/20"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select
          className="border rounded-lg px-4 py-2 outline-none bg-white min-w-[150px]"
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
        >
          <option value="all">{t('users.allRoles')}</option>
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden border">
        <table className="w-full text-left">

          <thead className="bg-slate-50 border-b">
          <tr>
            <th className="p-4 font-semibold text-slate-600">
              {t('users.name')}
            </th>

            <th className="p-4 font-semibold text-slate-600">
              {t('users.email')}
            </th>

            <th className="p-4 font-semibold text-slate-600">
              {t('users.roles')}
            </th>

            <th className="p-4 font-semibold text-slate-600 text-right">
              {t('common.actions')}
            </th>
          </tr>
          </thead>

          <tbody className="divide-y">
          {filteredUsers.map(user => (
            <tr key={user._id} className="hover:bg-slate-50/50 transition">

              <td className="p-4 font-medium text-slate-900">
                {user.name}
              </td>

              <td className="p-4 text-slate-600">
                {user.email}
              </td>

              <td className="p-4">
                <div className="flex gap-1">
                  {user.roles?.map(role => (
                    <span
                      key={role}
                      className="text-[10px] px-2 py-0.5 bg-slate-100 text-slate-600 rounded-full font-bold uppercase border"
                    >
                      {role}
                    </span>
                  ))}
                </div>
              </td>

              <td className="p-4 text-right space-x-2">

                <button
                  onClick={() => handleOpenModal(user)}
                  className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
                >
                  <Edit2 size={16}/>
                </button>

                <button
                  onClick={() => handleDelete(user._id)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                >
                  <Trash2 size={16}/>
                </button>

              </td>
            </tr>
          ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">

          <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-2xl">

            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              {editingUser ? <Edit2 size={20}/> : <Plus size={20}/>}

              {editingUser
                ? t('users.edit')
                : t('users.new')}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">

              <div>
                <label className="block text-sm font-medium mb-1 text-slate-700">
                  {t('users.name')}
                </label>

                <input
                  required
                  className="w-full border rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-emerald-500/20"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1 text-slate-700">
                  {t('users.email')}
                </label>

                <input
                  required
                  type="email"
                  className="w-full border rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-emerald-500/20"
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                />
              </div>

              {!editingUser && (
                <div>
                  <label className="block text-sm font-medium mb-1 text-slate-700">
                    {t('users.password')}
                  </label>

                  <input
                    required
                    type="password"
                    title="Minimum 6 characters"
                    className="w-full border rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-emerald-500/20"
                    value={formData.password}
                    onChange={e => setFormData({...formData, password: e.target.value})}
                  />
                </div>
              )}

              <div>
                <label className="block text-sm font-medium mb-1 text-slate-700">
                  {t('users.roles')}
                </label>

                <div className="flex gap-4 p-2 border rounded-lg bg-slate-50">
                  {['user', 'admin'].map(r => (
                    <label key={r} className="flex items-center gap-1 cursor-pointer">

                      <input
                        type="checkbox"
                        checked={formData.roles.includes(r)}
                        onChange={(e) => {
                          const newRoles = e.target.checked
                            ? [...formData.roles, r]
                            : formData.roles.filter(x => x !== r);

                          setFormData({...formData, roles: newRoles});
                        }}
                      />

                      <span className="text-xs capitalize">
                        {r}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="flex gap-2 justify-end mt-6">

                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-slate-600 font-medium"
                >
                  {t('common.cancel')}
                </button>

                <button
                  type="submit"
                  className="bg-emerald-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-emerald-700 shadow-lg shadow-emerald-100"
                >
                  {t('common.save')}
                </button>

              </div>

            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default UsersPage;