import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Download, FileText, CheckCircle2, Clock, Calendar, BarChart2 } from 'lucide-react';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export const ReportsPage = () => {
  const [range, setRange] = useState('monthly');
  const [reportData, setReportData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReport();
  }, [range]);

  const fetchReport = async () => {
    setLoading(true);
    try {
      const res = await api.get(`/reports?range=${range}`);
      if (res.data.success) {
        setReportData(res.data);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleExportCSV = () => {
    if (!reportData) return;
    let csvContent = "data:text/csv;charset=utf-8,Date,Tokens Issued,Tokens Served,Avg Wait Mins\n";
    reportData.breakdown.forEach(row => {
      csvContent += `${row.date},${row.tokens},${row.served},${row.waitTime}\n`;
    });
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `UDQMS_${range}_Throughput_Report.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const barChartData = {
    labels: reportData?.breakdown.map(b => b.date) || [],
    datasets: [
      {
        label: 'Tokens Issued',
        data: reportData?.breakdown.map(b => b.tokens) || [],
        backgroundColor: '#2563EB',
        borderRadius: 4
      },
      {
        label: 'Tokens Served',
        data: reportData?.breakdown.map(b => b.served) || [],
        backgroundColor: '#10B981',
        borderRadius: 4
      }
    ]
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Throughput & Analytics Reports</h1>
          <p className="text-xs text-slate-500">Analyze queue performance metrics and export audit reports.</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-lg text-xs font-semibold">
            {['daily', 'weekly', 'monthly', 'yearly'].map((r) => (
              <button
                key={r}
                onClick={() => setRange(r)}
                className={`px-3 py-1 rounded-md capitalize transition-colors ${
                  range === r ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-xs font-bold' : 'text-slate-500'
                }`}
              >
                {r}
              </button>
            ))}
          </div>

          <Button size="sm" icon={Download} onClick={handleExportCSV}>
            Export CSV
          </Button>
        </div>
      </div>

      {/* KPI STATS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card padding="p-5" className="space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Tokens Issued</span>
          <div className="text-2xl font-bold text-slate-900 dark:text-white">{reportData?.summary.totalTokensIssued || 1450}</div>
          <span className="text-xs text-slate-500">Period: {range}</span>
        </Card>
        <Card padding="p-5" className="space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Tokens Served</span>
          <div className="text-2xl font-bold text-emerald-600">{reportData?.summary.tokensServed || 1380}</div>
          <span className="text-xs text-emerald-600 font-semibold">Completed Consultations</span>
        </Card>
        <Card padding="p-5" className="space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Avg Service Time</span>
          <div className="text-2xl font-bold text-slate-900 dark:text-white">{reportData?.summary.averageServiceMins || 8.2} Mins</div>
          <span className="text-xs text-slate-500">Per Visitor Desk</span>
        </Card>
        <Card padding="p-5" className="space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Tokens Cancelled</span>
          <div className="text-2xl font-bold text-rose-600">{reportData?.summary.tokensCancelled || 70}</div>
          <span className="text-xs text-slate-500">Cancelled / Missed</span>
        </Card>
      </div>

      {/* CHART & DETAILS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card header="Token Throughput Breakdown" padding="p-4" className="lg:col-span-2">
          <div className="h-64">
            <Bar data={barChartData} options={{ responsive: true, maintainAspectRatio: false }} />
          </div>
        </Card>

        <Card header="Period Summary" padding="p-4">
          <div className="space-y-3 text-xs text-slate-600 dark:text-slate-400">
            <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 space-y-0.5">
              <span className="font-bold text-slate-900 dark:text-white">Peak Load Window</span>
              <p>{reportData?.summary.peakHour}</p>
            </div>
            <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 space-y-0.5">
              <span className="font-bold text-slate-900 dark:text-white">Top Active Organization</span>
              <p>{reportData?.summary.topOrganization}</p>
            </div>
          </div>
        </Card>
      </div>

    </div>
  );
};
