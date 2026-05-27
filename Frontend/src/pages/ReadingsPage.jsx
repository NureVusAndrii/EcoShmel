// src/pages/ReadingsPage.jsx
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import api from '../api/axios';
import { Database, Download, Upload, FileJson, ArrowUpDown } from 'lucide-react';
import toast from 'react-hot-toast';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

const ReadingsPage = () => {
  const { t, i18n } = useTranslation();

  const [readings, setReadings] = useState([]);
  const [sensors, setSensors] = useState([]);
  const [selectedSensor, setSelectedSensor] = useState('all');
  const [sortOrder, setSortOrder] = useState('desc');
  const [loading, setLoading] = useState(false);

  useEffect(() => { fetchSensors(); }, []);
  useEffect(() => { fetchReadings(); }, [selectedSensor, sortOrder]);

  const fetchSensors = async () => {
    try {
      const { data } = await api.get('/sensors');
      setSensors(data);
    } catch (err) {
      toast.error(t('readings.sensorError'));
    }
  };

  const fetchReadings = async () => {
    try {
      setLoading(true);
      const { data } = await api.get(`/admin/readings`, {
        params: { sensorId: selectedSensor, sort: sortOrder }
      });
      setReadings(data);
    } catch (err) {
      toast.error(t('readings.loadError'));
    } finally {
      setLoading(false);
    }
  };

  const handleExportPDF = () => {
    try {
      const doc = new jsPDF();
      doc.text("EcoShmel Readings Report", 14, 15);

      const tableRows = readings.map(r => [
        r.sensorId?.uid || 'N/A',
        r.value.toString(),
        r.unit,
        r.capturedAt
          ? new Date(r.capturedAt).toLocaleString(
            i18n.language === 'uk' ? 'uk-UA' : 'en-US'
          )
          : 'N/A'
      ]);

      autoTable(doc, {
        head: [['UID', 'Value', 'Unit', 'Timestamp']],
        body: tableRows,
        startY: 25,
        styles: { font: "helvetica" }
      });

      doc.save(`report_${Date.now()}.pdf`);
      toast.success(t('readings.pdfSuccess'));
    } catch (err) {
      toast.error("PDF Export Error");
    }
  };

  const handleExportJSON = () => {
    try {
      const exportData = readings.map(r => ({
        sensorId: r.sensorId?._id || r.sensorId,
        uid: r.sensorId?.uid,
        value: r.value,
        unit: r.unit,
        capturedAt: r.capturedAt
      }));

      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(exportData, null, 2));
      const downloadAnchorNode = document.createElement('a');
      downloadAnchorNode.setAttribute("href", dataStr);
      downloadAnchorNode.setAttribute("download", `readings_backup_${Date.now()}.json`);
      document.body.appendChild(downloadAnchorNode);
      downloadAnchorNode.click();
      downloadAnchorNode.remove();

      toast.success(t('readings.jsonSuccess'));
    } catch (err) {
      toast.error("JSON Export Error");
    }
  };

  const handleImportJSON = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();

    reader.onload = async (event) => {
      try {
        const json = JSON.parse(event.target.result);
        await api.post('/admin/readings/import', json);

        toast.success(t('readings.importSuccess'));
        fetchReadings();
      } catch (err) {
        toast.error(t('readings.importError'));
      } finally {
        e.target.value = '';
      }
    };

    reader.readAsText(file);
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
          <Database className="text-blue-600" /> {t('readings.title')}
        </h1>

        <div className="flex gap-2">
          <label className="flex items-center gap-2 bg-white text-slate-700 px-3 py-2 rounded-lg hover:bg-slate-50 transition cursor-pointer border shadow-sm text-sm">
            <Upload size={16}/> {t('common.import')}
            <input type="file" accept=".json" hidden onChange={handleImportJSON} />
          </label>

          <button
            onClick={handleExportJSON}
            className="flex items-center gap-2 bg-slate-800 text-white px-3 py-2 rounded-lg hover:bg-slate-900 transition shadow-sm text-sm"
          >
            <FileJson size={16}/> JSON
          </button>

          <button
            onClick={handleExportPDF}
            className="flex items-center gap-2 bg-emerald-600 text-white px-3 py-2 rounded-lg hover:bg-emerald-700 transition shadow-sm text-sm"
          >
            <Download size={16}/> PDF
          </button>
        </div>
      </div>

      <div className="bg-white p-4 rounded-xl shadow-sm mb-6 flex items-center gap-6 border">
        <div className="flex items-center gap-4">
          <span className="text-sm font-medium text-slate-500">{t('readings.sensor')}:</span>

          <select
            className="border rounded-lg px-3 py-1.5 outline-none bg-slate-50"
            value={selectedSensor}
            onChange={(e) => setSelectedSensor(e.target.value)}
          >
            <option value="all">{t('readings.allDevices')}</option>

            {sensors.map(s => (
              <option key={s._id} value={s._id}>
                {s.uid}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-4 border-l pl-6">
          <button
            onClick={() => setSortOrder(sortOrder === 'desc' ? 'asc' : 'desc')}
            className="flex items-center gap-2 text-sm bg-slate-100 px-3 py-1.5 rounded-md hover:bg-slate-200 transition"
          >
            <ArrowUpDown size={14}/>
            {sortOrder === 'desc'
              ? t('readings.newest')
              : t('readings.oldest')}
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden border">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b">
          <tr>
            <th className="p-4 font-semibold text-slate-600">{t('readings.sensor')}</th>
            <th className="p-4 font-semibold text-slate-600">{t('readings.value')}</th>
            <th className="p-4 font-semibold text-slate-600">{t('readings.unit')}</th>
            <th className="p-4 font-semibold text-slate-600">{t('readings.timestamp')}</th>
          </tr>
          </thead>

          <tbody className="divide-y">
          {loading ? (
            <tr>
              <td colSpan="4" className="p-10 text-center text-slate-400">
                {t('common.loading')}
              </td>
            </tr>
          ) : readings.length === 0 ? (
            <tr>
              <td colSpan="4" className="p-10 text-center text-slate-400">
                {t('readings.noData')}
              </td>
            </tr>
          ) : (
            readings.map((r, i) => (
              <tr key={i} className="hover:bg-slate-50/50 transition">
                <td className="p-4 font-mono text-blue-600">
                  {r.sensorId?.uid || 'N/A'}
                </td>

                <td className="p-4 font-bold text-slate-800">
                  {r.value}
                </td>

                <td className="p-4 text-slate-500">
                  {r.unit}
                </td>

                <td className="p-4 text-slate-600">
                  {r.capturedAt
                    ? new Date(r.capturedAt).toLocaleString(
                      i18n.language === 'uk' ? 'uk-UA' : 'en-US'
                    )
                    : 'N/A'}
                </td>
              </tr>
            ))
          )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ReadingsPage;