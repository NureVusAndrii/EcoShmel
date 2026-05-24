import { useEffect, useState } from 'react';
import api from '../api/axios';
import { Bell, CheckCircle, AlertTriangle, Activity, X } from 'lucide-react';
import toast from 'react-hot-toast';

const AlertsPage = () => {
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
        api.get('/rules') // Припускаємо, що такий роут є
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
      toast.error("Помилка завантаження даних");
    }
  };

  useEffect(() => { fetchData(); }, []);

  const handleCreateAlert = async (e) => {
    e.preventDefault();
    if (!formData.message) return toast.error("Введіть повідомлення");

    try {
      // Знаходимо координати обраного датчика, щоб тривога мала гео-позицію
      const selectedSensor = sensors.find(s => s._id === formData.sensorId);
      const payload = {
        ...formData,
        geo: selectedSensor?.location || { type: "Point", coordinates: [0, 0] }
      };

      await api.post('/admin/alerts', payload);
      toast.success("Тривогу оголошено!");
      setIsModalOpen(false);
      setFormData({ type: 'manual', message: '', municipalityId: '', sensorId: '', ruleId: '' });
      fetchData();
    } catch (err) {
      toast.error("Не вдалося створити тривогу");
    }
  };

  const resolveAlert = async (id) => {
    try {
      await api.patch(`/admin/alerts/${id}/resolve`);
      toast.success("Тривогу завершено");
      fetchData();
    } catch (err) {
      toast.error("Помилка завершення");
    }
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
          <Bell className="text-emerald-600" /> Моніторинг тривог
        </h1>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition flex items-center gap-2 shadow-lg shadow-red-200"
        >
          <AlertTriangle size={18}/> Створити ручну тривогу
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
                      {isActive ? 'Активна' : 'Завершена'}
                    </span>
                  </div>
                  <p className="text-slate-600 text-sm mb-2">{alert.message}</p>
                  <div className="flex gap-4 text-[10px] text-slate-400">
                    <span>Муніципалітет: {alert.municipalityId?.name || '—'}</span>
                    <span>Датчик: {alert.sensorId?.uid || '—'}</span>
                  </div>
                </div>
              </div>
              {isActive && (
                <button onClick={() => resolveAlert(alert._id)} className="bg-slate-900 text-white px-4 py-2 rounded-xl hover:bg-black transition flex items-center gap-2 text-sm">
                  <CheckCircle size={16}/> Завершити
                </button>
              )}
            </div>
          );
        })}
      </div>

      {/* MODAL WINDOW */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden">
            <div className="bg-red-600 p-6 flex justify-between items-center text-white">
              <h2 className="text-xl font-bold flex items-center gap-2"><AlertTriangle /> Нова ручна тривога</h2>
              <button onClick={() => setIsModalOpen(false)} className="hover:rotate-90 transition-transform"><X /></button>
            </div>

            <form onSubmit={handleCreateAlert} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Датчик</label>
                  <select required className="w-full border rounded-xl p-2.5 bg-slate-50 outline-none focus:ring-2 focus:ring-red-500"
                          value={formData.sensorId} onChange={e => setFormData({...formData, sensorId: e.target.value})}>
                    <option value="">Оберіть датчик...</option>
                    {sensors.map(s => <option key={s._id} value={s._id}>{s.uid} ({s.type})</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Муніципалітет</label>
                  <select required className="w-full border rounded-xl p-2.5 bg-slate-50 outline-none focus:ring-2 focus:ring-red-500"
                          value={formData.municipalityId} onChange={e => setFormData({...formData, municipalityId: e.target.value})}>
                    <option value="">Оберіть регіон...</option>
                    {municipalities.map(m => <option key={m._id} value={m._id}>{m.name}</option>)}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Порогове правило (опційно)</label>
                <select className="w-full border rounded-xl p-2.5 bg-slate-50"
                        value={formData.ruleId} onChange={e => setFormData({...formData, ruleId: e.target.value})}>
                  <option value="">Без прив'язки до правила</option>
                  {rules.map(r => <option key={r._id} value={r._id}>{r.metric} {r.operator} {r.threshold}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Повідомлення для пуш-сповіщення</label>
                <textarea required rows="3" className="w-full border rounded-xl p-2.5 bg-slate-50 outline-none focus:ring-2 focus:ring-red-500"
                          placeholder="Опишіть небезпеку..."
                          value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})}
                ></textarea>
              </div>

              <div className="flex gap-3 pt-4">
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-3 text-slate-500 font-bold hover:bg-slate-50 rounded-xl transition">Скасувати</button>
                <button type="submit" className="flex-1 py-3 bg-red-600 text-white font-bold rounded-xl hover:bg-red-700 transition shadow-lg shadow-red-200">ОГОЛОСИТИ ТРИВОГУ</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AlertsPage;