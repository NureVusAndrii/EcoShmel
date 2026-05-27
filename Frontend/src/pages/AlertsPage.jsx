// src/pages/AlertsPage.jsx
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import api from '../api/axios';
import { Bell, CheckCircle, AlertTriangle, Activity, X } from 'lucide-react';
import toast from 'react-hot-toast';

const AlertsPage = () => {
  const { t } = useTranslation();

  const [alerts, setAlerts] = useState([]);
  const [sensors, setSensors] = useState([]);
  const [municipalities, setMunicipalities] = useState([]);
  const [rules, setRules] = useState([]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    type: 'manual',
    message: '',
    municipalityId: '',
    sensorId: '',
    ruleId: ''
  });

  const fetchData = async () => {
    try {
      const [resAlerts, resSensors, resMuni, resRules] = await Promise.all([
        api.get('/alerts'),
        api.get('/sensors'),
        api.get('/municipalities'),
        api.get('/rules')
      ]);

      const sorted = resAlerts.data.sort((a, b) => {
        if (!a.resolvedAt && b.resolvedAt) return -1;
        if (a.resolvedAt && !b.resolvedAt) return 1;
        return new Date(b.triggeredAt) - new Date(a.triggeredAt);
      });

      setAlerts(sorted);
      setSensors(resSensors.data);
      setMunicipalities(resMuni.data);
      setRules(resRules.data);
    } catch (err) {
      toast.error(t('alerts.loadError'));
    }
  };

  useEffect(() => { fetchData(); }, []);

  const handleCreateAlert = async (e) => {
    e.preventDefault();
    if (!formData.message) return toast.error(t('alerts.emptyMessage'));

    try {
      const selectedSensor = sensors.find(s => s._id === formData.sensorId);
      const payload = {
        ...formData,
        geo: selectedSensor?.location || { type: "Point", coordinates: [0, 0] }
      };

      await api.post('/admin/alerts', payload);
      toast.success(t('alerts.created'));
      setIsModalOpen(false);
      setFormData({ type: 'manual', message: '', municipalityId: '', sensorId: '', ruleId: '' });
      fetchData();
    } catch (err) {
      toast.error(t('alerts.createError'));
    }
  };

  const resolveAlert = async (id) => {
    try {
      await api.patch(`/admin/alerts/${id}/resolve`);
      toast.success(t('alerts.resolvedSuccess'));
      fetchData();
    } catch (err) {
      toast.error(t('alerts.resolveError'));
    }
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
          <Bell className="text-emerald-600" /> {t('alerts.title')}
        </h1>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition flex items-center gap-2 shadow-lg shadow-red-200"
        >
          <AlertTriangle size={18}/> {t('alerts.create')}
        </button>
      </div>

      <div className="grid gap-4">
        {alerts.map(alert => {
          const isActive = !alert.resolvedAt;
          return (
            <div key={alert._id} className={`p-5 rounded-2xl border-l-8 shadow-sm bg-white flex justify-between items-center ${isActive ? 'border-red-500' : 'border-blue-400 opacity-80'}`}>
              <div className="flex gap-4">
                <div className={`p-3 rounded-full h-fit ${isActive ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600'}`}>
                  {isActive ? <Activity size={24}/> : <CheckCircle size={24}/>}
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-bold text-slate-800 uppercase">{alert.type}</span>
                    <span className={`text-[10px] px-2 py-0.5 rounded font-black ${isActive ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'}`}>
                      {isActive ? t('alerts.active') : t('alerts.resolved')}
                    </span>
                  </div>
                  <p className="text-slate-600 text-sm mb-2">{alert.message}</p>
                  <div className="flex gap-4 text-[10px] text-slate-400">
                    <span>{t('alerts.municipality')}: {alert.municipalityId?.name || '—'}</span>
                    <span>{t('alerts.sensor')}: {alert.sensorId?.uid || '—'}</span>
                  </div>
                </div>
              </div>
              {isActive && (
                <button onClick={() => resolveAlert(alert._id)} className="bg-slate-900 text-white px-4 py-2 rounded-xl hover:bg-black transition flex items-center gap-2 text-sm">
                  <CheckCircle size={16}/> {t('alerts.resolve')}
                </button>
              )}
            </div>
          );
        })}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden">
            <div className="bg-red-600 p-6 flex justify-between items-center text-white">
              <h2 className="text-xl font-bold flex items-center gap-2"><AlertTriangle /> {t('alerts.newAlert')}</h2>
              <button onClick={() => setIsModalOpen(false)} className="hover:rotate-90 transition-transform"><X /></button>
            </div>

            <form onSubmit={handleCreateAlert} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">{t('alerts.sensor')}</label>
                  <select required className="w-full border rounded-xl p-2.5 bg-slate-50 outline-none focus:ring-2 focus:ring-red-500"
                          value={formData.sensorId} onChange={e => setFormData({...formData, sensorId: e.target.value})}>
                    <option value="">{t('alerts.selectSensor')}</option>
                    {sensors.map(s => <option key={s._id} value={s._id}>{s.uid} ({s.type})</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">{t('alerts.municipality')}</label>
                  <select required className="w-full border rounded-xl p-2.5 bg-slate-50 outline-none focus:ring-2 focus:ring-red-500"
                          value={formData.municipalityId} onChange={e => setFormData({...formData, municipalityId: e.target.value})}>
                    <option value="">{t('alerts.selectRegion')}</option>
                    {municipalities.map(m => <option key={m._id} value={m._id}>{m.name}</option>)}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">{t('alerts.rule')}</label>
                <select className="w-full border rounded-xl p-2.5 bg-slate-50"
                        value={formData.ruleId} onChange={e => setFormData({...formData, ruleId: e.target.value})}>
                  <option value="">{t('alerts.noRule')}</option>
                  {rules.map(r => <option key={r._id} value={r._id}>{r.metric} {r.operator} {r.threshold}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">{t('alerts.message')}</label>
                <textarea required rows="3" className="w-full border rounded-xl p-2.5 bg-slate-50 outline-none focus:ring-2 focus:ring-red-500"
                          placeholder={t('alerts.placeholder')}
                          value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})}
                ></textarea>
              </div>

              <div className="flex gap-3 pt-4">
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-3 text-slate-500 font-bold hover:bg-slate-50 rounded-xl transition">{t('common.cancel')}</button>
                <button type="submit" className="flex-1 py-3 bg-red-600 text-white font-bold rounded-xl hover:bg-red-700 transition shadow-lg shadow-red-200">{t('alerts.announce')}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AlertsPage;