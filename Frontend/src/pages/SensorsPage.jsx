// src/pages/SensorsPage.jsx
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import api from '../api/axios';
import { Search, Plus, Edit2, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';

const SensorsPage = () => {
  const { t } = useTranslation();

  const [sensors, setSensors] = useState([]);
  const [municipalities, setMunicipalities] = useState([]);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSensor, setEditingSensor] = useState(null);
  const [formData, setFormData] = useState({ uid: '', type: '', municipalityId: '', coordinates: [0, 0] });

  const fetchData = async () => {
    try {
      const [resSensors, resMuni] = await Promise.all([
        api.get('/sensors'),
        api.get('/municipalities')
      ]);
      setSensors(resSensors.data);
      setMunicipalities(resMuni.data);
    } catch (err) {
      toast.error(t('sensors.loadError'));
    }
  };

  useEffect(() => { fetchData(); }, []);

  const uniqueTypes = [...new Set(sensors.map(s => s.type))];

  const filteredSensors = sensors.filter(s =>
    s.uid.toLowerCase().includes(search.toLowerCase()) &&
    (typeFilter === 'all' || s.type === typeFilter)
  );

  const handleOpenModal = (sensor = null) => {
    if (sensor) {
      setEditingSensor(sensor);
      setFormData({
        uid: sensor.uid,
        type: sensor.type,
        municipalityId: sensor.municipalityId?._id || '',
        coordinates: sensor.location?.coordinates || [0, 0]
      });
    } else {
      setEditingSensor(null);
      setFormData({ uid: '', type: '', municipalityId: '', coordinates: [0, 0] });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingSensor) {
        await api.patch(`/sensors/${editingSensor._id}`, formData);
        toast.success(t('sensors.updated'));
      } else {
        await api.post('/sensors', formData);
        toast.success(t('sensors.created'));
      }

      setIsModalOpen(false);
      fetchData();
    } catch (err) {
      toast.error(err.response?.data?.message || t('sensors.saveError'));
    }
  };

  const handleDelete = async (id) => {
    if (!confirm(t('sensors.deleteConfirm'))) return;

    try {
      await api.delete(`/admin/sensors/${id}`);
      toast.success(t('sensors.deleted'));
      fetchData();
    } catch (err) {
      toast.error(t('sensors.deleteError'));
    }
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-slate-800">
          {t('sensors.title')}
        </h1>

        <button
          onClick={() => handleOpenModal()}
          className="flex items-center gap-2 bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition shadow-md"
        >
          <Plus size={18}/> {t('sensors.add')}
        </button>
      </div>

      <div className="bg-white p-4 rounded-xl shadow-sm mb-6 flex gap-4 border">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 text-slate-400" size={18}/>

          <input
            type="text"
            placeholder={t('sensors.search')}
            className="w-full pl-10 pr-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-emerald-500/20"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select
          className="border rounded-lg px-4 py-2 outline-none bg-white"
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
        >
          <option value="all">{t('sensors.allTypes')}</option>

          {uniqueTypes.map(type => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden border">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b">
          <tr>
            <th className="p-4 font-semibold text-slate-600">
              {t('sensors.uid')}
            </th>

            <th className="p-4 font-semibold text-slate-600">
              {t('sensors.type')}
            </th>

            <th className="p-4 font-semibold text-slate-600">
              {t('sensors.municipality')}
            </th>

            <th className="p-4 font-semibold text-slate-600 text-right">
              {t('common.actions')}
            </th>
          </tr>
          </thead>

          <tbody className="divide-y">
          {filteredSensors.map(sensor => (
            <tr key={sensor._id} className="hover:bg-slate-50/50 transition">
              <td className="p-4 font-medium text-slate-900">
                {sensor.uid}
              </td>

              <td className="p-4 text-slate-600">
                {sensor.type}
              </td>

              <td className="p-4 text-slate-600">
                {sensor.municipalityId?.name || '—'}
              </td>

              <td className="p-4 text-right space-x-2">
                <button
                  onClick={() => handleOpenModal(sensor)}
                  className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                >
                  <Edit2 size={16}/>
                </button>

                <button
                  onClick={() => handleDelete(sensor._id)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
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

            <h2 className="text-xl font-bold mb-4">
              {editingSensor
                ? t('sensors.edit')
                : t('sensors.add')}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">

              <div>
                <label className="block text-sm font-medium mb-1">
                  {t('sensors.uid')}
                </label>

                <input
                  required
                  className="w-full border rounded-lg p-2"
                  value={formData.uid}
                  onChange={e => setFormData({...formData, uid: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  {t('sensors.type')}
                </label>

                <input
                  required
                  className="w-full border rounded-lg p-2"
                  value={formData.type}
                  onChange={e => setFormData({...formData, type: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  {t('sensors.municipality')}
                </label>

                <select
                  required
                  className="w-full border rounded-lg p-2"
                  value={formData.municipalityId}
                  onChange={e => setFormData({...formData, municipalityId: e.target.value})}
                >
                  <option value="">
                    {t('sensors.select')}
                  </option>

                  {municipalities.map(m => (
                    <option key={m._id} value={m._id}>
                      {m.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex gap-2 justify-end mt-6">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-slate-600"
                >
                  {t('common.cancel')}
                </button>

                <button
                  type="submit"
                  className="bg-emerald-600 text-white px-4 py-2 rounded-lg font-bold"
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

export default SensorsPage;