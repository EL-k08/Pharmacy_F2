import React, { useState } from 'react';
import {
  Headset,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Activity,
  FileSearch,
  BarChart3,
} from 'lucide-react';
import { OperatorVerificationTicket, PrescriptionOrder } from '../types/pharmacy';
import { INITIAL_OPERATOR_TICKETS } from '../data/phase2Data';

interface OperatorDashboardProps {
  orders: PrescriptionOrder[];
  onApproveOrderDose: (orderId: string, stepIndex: number) => void;
}

/**
 * Dedicated Operator Dashboard (Role-Isolated).
 * Handles prescription authenticity verification, OCR triage tickets,
 * 2-minute express SLA monitoring, and live status charts.
 */
export const OperatorDashboard: React.FC<OperatorDashboardProps> = ({
  orders,
  onApproveOrderDose,
}) => {
  const [tickets, setTickets] = useState<OperatorVerificationTicket[]>(INITIAL_OPERATOR_TICKETS);
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'verified'>('all');

  const handleResolveTicket = (ticketId: string) => {
    setTickets((prev) =>
      prev.map((t) => (t.id === ticketId ? { ...t, status: 'verified' } : t))
    );
  };

  const filteredTickets = tickets.filter(
    (t) => filterStatus === 'all' || t.status === filterStatus
  );

  // Stage distribution counts for SVG chart
  const stageStats = [
    { label: 'ثبت اولیه', count: orders.filter((o) => o.currentStepIndex === 0).length, color: '#7209b7' },
    { label: 'بررسی دوز', count: orders.filter((o) => o.currentStepIndex === 1).length, color: '#9d4edd' },
    { label: 'انبار تفت', count: orders.filter((o) => o.currentStepIndex === 2).length, color: '#b5179e' },
    { label: 'چیدمان و فاکتور', count: orders.filter((o) => o.currentStepIndex === 3 || o.currentStepIndex === 4).length, color: '#f72585' },
    { label: 'آماده باجه', count: orders.filter((o) => o.currentStepIndex >= 5).length, color: '#10b981' },
  ];

  const maxStage = Math.max(1, ...stageStats.map((s) => s.count));

  return (
    <div className="space-y-6 text-right">
      {/* Operator KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-[#1f0714] rounded-3xl p-5 border-2 border-[#ecd3e5] dark:border-[#590d22]">
          <span className="text-xs font-bold text-[#6e5564] dark:text-[#d8b4cc] block">کل سفارش‌های تحت پایش</span>
          <strong className="text-2xl font-black text-[#38040e] dark:text-white mt-1 block">{orders.length} نسخه</strong>
        </div>
        <div className="bg-white dark:bg-[#1f0714] rounded-3xl p-5 border-2 border-[#ecd3e5] dark:border-[#590d22]">
          <span className="text-xs font-bold text-[#6e5564] dark:text-[#d8b4cc] block">صف بازبینی OCR و بیمه</span>
          <strong className="text-2xl font-black text-[#f72585] mt-1 block">
            {tickets.filter((t) => t.status === 'pending').length} مورد باز
          </strong>
        </div>
        <div className="bg-white dark:bg-[#1f0714] rounded-3xl p-5 border-2 border-[#ecd3e5] dark:border-[#590d22]">
          <span className="text-xs font-bold text-[#6e5564] dark:text-[#d8b4cc] block">میانگین زمان تایید اپراتور</span>
          <strong className="text-2xl font-black text-[#7209b7] dark:text-[#f72585] mt-1 block">۹۵ ثانیه</strong>
        </div>
        <div className="bg-white dark:bg-[#1f0714] rounded-3xl p-5 border-2 border-[#ecd3e5] dark:border-[#590d22]">
          <span className="text-xs font-bold text-[#6e5564] dark:text-[#d8b4cc] block">نرخ رعایت باجه ۲ دقیقه‌ای</span>
          <strong className="text-2xl font-black text-emerald-600 mt-1 block">۹۶٪ SLA</strong>
        </div>
      </div>

      {/* Pipeline Chart + Active Orders Quick Triage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 sticky-right-sidebar lg:sticky lg:top-0 lg:self-start z-20 bg-white dark:bg-[#1f0714] rounded-3xl p-6 border-2 border-[#ecd3e5] dark:border-[#590d22] space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#f3e5f0] dark:border-[#590d22]">
            <h3 className="text-sm font-black text-[#38040e] dark:text-white flex items-center gap-2">
              <BarChart3 size={17} className="text-[#f72585]" />
              <span>توزیع لحظه‌ای نسخه‌ها در گام‌های ۶گانه</span>
            </h3>
          </div>

          <div className="space-y-3 pt-1">
            {stageStats.map((st) => (
              <div key={st.label} className="space-y-1">
                <div className="flex justify-between text-xs font-bold text-[#38040e] dark:text-white">
                  <span>{st.label}</span>
                  <span>{st.count} سفارش</span>
                </div>
                <div className="w-full h-3 rounded-full bg-[#faf4f8] dark:bg-[#2b091f] overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${Math.max(8, (st.count / maxStage) * 100)}%`,
                      backgroundColor: st.color,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Verification Tickets Table */}
        <div className="lg:col-span-7 bg-white dark:bg-[#1f0714] rounded-3xl p-6 border-2 border-[#ecd3e5] dark:border-[#590d22] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#f3e5f0] dark:border-[#590d22]">
            <h3 className="text-sm font-black text-[#38040e] dark:text-white flex items-center gap-2">
              <FileSearch size={17} className="text-[#7209b7]" />
              <span>کارتابل اعتبارسنجی نسخه‌ها و رفع مغایرت بیمه</span>
            </h3>

            <div className="flex gap-1.5 text-[11px]">
              {(['all', 'pending', 'verified'] as const).map((st) => (
                <button
                  key={st}
                  onClick={() => setFilterStatus(st)}
                  className={`px-3 py-1 rounded-xl font-bold cursor-pointer ${
                    filterStatus === st
                      ? 'bg-[#7209b7] text-white'
                      : 'bg-[#faf4f8] dark:bg-[#250918] text-[#590d22] dark:text-[#d8b4cc]'
                  }`}
                >
                  {st === 'all' ? 'همه' : st === 'pending' ? 'در انتظار بررسی' : 'تاییدشده'}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#ecd3e5] dark:border-[#590d22]">
            <table className="w-full text-right text-xs">
              <thead className="bg-[#f7eef7] dark:bg-[#2b091f] text-[#38040e] dark:text-white font-black">
                <tr>
                  <th className="p-3">سفارش</th>
                  <th className="p-3">داروخانه</th>
                  <th className="p-3">شرح کنترل اپراتور</th>
                  <th className="p-3">وضعیت</th>
                  <th className="p-3 text-center">اقدام</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f3e5f0] dark:divide-[#590d22]">
                {filteredTickets.map((t) => (
                  <tr key={t.id} className="hover:bg-[#FCF9F5] dark:hover:bg-[#250918]">
                    <td className="p-3 font-mono font-black text-[#590d22] dark:text-[#f72585]">{t.trackingCode}</td>
                    <td className="p-3 font-bold text-[#2b091f] dark:text-white">{t.pharmacyName}</td>
                    <td className="p-3 text-[#6e5564] dark:text-[#d8b4cc]">{t.issueTitle}</td>
                    <td className="p-3">
                      {t.status === 'verified' ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 font-bold text-[10px]">
                          <CheckCircle2 size={11} />
                          تایید شده
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 font-bold text-[10px]">
                          <Clock size={11} />
                          در انتظار اپراتور
                        </span>
                      )}
                    </td>
                    <td className="p-3 text-center">
                      {t.status === 'pending' ? (
                        <button
                          onClick={() => {
                            handleResolveTicket(t.id);
                            const target = orders.find((o) => o.id === t.orderId);
                            if (target && target.currentStepIndex < 1) {
                              onApproveOrderDose(target.id, 1);
                            }
                          }}
                          className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#590d22] to-[#f72585] text-white font-black text-[11px] cursor-pointer"
                        >
                          تایید اصالت ✓
                        </button>
                      ) : (
                        <span className="text-[11px] text-stone-400">مختومه</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
