import React, { useState } from 'react';
import {
  Crown,
  TrendingUp,
  Store,
  ShieldCheck,
  Coins,
  Lock,
  Eye,
} from 'lucide-react';
import { PrescriptionOrder } from '../types/pharmacy';
import { TAFT_PHARMACIES } from '../data/taftData';

interface AdminDashboardProps {
  orders: PrescriptionOrder[];
  onInspectPharmacy?: (pharmacyId?: string) => void;
}

/**
 * Dedicated Site Admin Dashboard (Role-Isolated).
 * Displays Taft network macro KPIs, Revenue Model financial breakdown charts,
 * per-pharmacy performance table, and RBAC isolation audit matrix.
 */
export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  orders,
  onInspectPharmacy,
}) => {
  const [selectedMetric, setSelectedMetric] = useState<'orders' | 'revenue'>('revenue');

  // Revenue model aggregates across active orders + monthly SaaS baseline
  const totalGrossVolume = orders.reduce((sum, o) => sum + o.finalAmount, 0);
  const serviceFeeRevenue = Math.round(totalGrossVolume * 0.04);
  const bnplFeeRevenue = orders
    .filter((o) => o.paymentMethod === 'installment')
    .reduce((sum, o) => sum + Math.round(o.patientShare * 0.03), 0);
  const saasSubscriptionRevenue = TAFT_PHARMACIES.length * 1850000; // 1.85M Toman/month per pharmacy
  const deliveryMarginRevenue = Math.max(1, Math.floor(orders.length / 2)) * 12000;
  const totalEstimatedMonthlyRevenue =
    serviceFeeRevenue + bnplFeeRevenue + saasSubscriptionRevenue + deliveryMarginRevenue;

  const revenueStreams = [
    {
      label: 'اشتراک نرم‌افزاری داروخانه‌ها (SaaS)',
      amount: saasSubscriptionRevenue,
      color: '#7209b7',
      percent: Math.round((saasSubscriptionRevenue / totalEstimatedMonthlyRevenue) * 100),
    },
    {
      label: 'حق سرویس شفاف پلتفرم (۴٪)',
      amount: serviceFeeRevenue,
      color: '#f72585',
      percent: Math.max(2, Math.round((serviceFeeRevenue / totalEstimatedMonthlyRevenue) * 100)),
    },
    {
      label: 'کارمزد تسویه اقساطی (BNPL)',
      amount: bnplFeeRevenue,
      color: '#b5179e',
      percent: Math.max(1, Math.round((bnplFeeRevenue / totalEstimatedMonthlyRevenue) * 100)),
    },
    {
      label: 'حاشیه ارسال پیک بومی تفت',
      amount: deliveryMarginRevenue,
      color: '#10b981',
      percent: Math.max(1, Math.round((deliveryMarginRevenue / totalEstimatedMonthlyRevenue) * 100)),
    },
  ];

  const pharmacyPerf = TAFT_PHARMACIES.map((p) => {
    const pOrders = orders.filter((o) => o.pharmacyId === p.id);
    const vol = pOrders.reduce((s, o) => s + o.finalAmount, 0);
    return {
      ...p,
      orderCount: pOrders.length,
      volume: vol,
      readyCount: pOrders.filter((o) => o.currentStepIndex >= 5).length,
    };
  });

  const maxOrders = Math.max(1, ...pharmacyPerf.map((p) => p.orderCount));
  const maxVolume = Math.max(1, ...pharmacyPerf.map((p) => p.volume));

  return (
    <div className="space-y-6 text-right">
      {/* Executive KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-[#1f0714] rounded-3xl p-5 border-2 border-[#ecd3e5] dark:border-[#590d22] flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-[#6e5564] dark:text-[#d8b4cc] block">ارزش کل نسخ شبکه تفت</span>
            <strong className="text-xl font-black text-[#38040e] dark:text-white mt-1 block">
              {totalGrossVolume.toLocaleString('fa-IR')} ت
            </strong>
          </div>
          <TrendingUp size={24} className="text-[#f72585]" />
        </div>

        <div className="bg-white dark:bg-[#1f0714] rounded-3xl p-5 border-2 border-[#ecd3e5] dark:border-[#590d22] flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-[#6e5564] dark:text-[#d8b4cc] block">درآمد ماهانه پلتفرم</span>
            <strong className="text-xl font-black text-[#7209b7] dark:text-[#f72585] mt-1 block">
              {totalEstimatedMonthlyRevenue.toLocaleString('fa-IR')} ت
            </strong>
          </div>
          <Coins size={24} className="text-[#7209b7]" />
        </div>

        <div className="bg-white dark:bg-[#1f0714] rounded-3xl p-5 border-2 border-[#ecd3e5] dark:border-[#590d22] flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-[#6e5564] dark:text-[#d8b4cc] block">داروخانه‌های فعال تفت</span>
            <strong className="text-xl font-black text-[#38040e] dark:text-white mt-1 block">
              {TAFT_PHARMACIES.length} مرکز معتمد
            </strong>
          </div>
          <Store size={24} className="text-emerald-600" />
        </div>

        <div className="bg-white dark:bg-[#1f0714] rounded-3xl p-5 border-2 border-[#ecd3e5] dark:border-[#590d22] flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-[#6e5564] dark:text-[#d8b4cc] block">وضعیت ایزوله‌سازی نقش‌ها</span>
            <strong className="text-sm font-black text-emerald-700 dark:text-emerald-400 mt-1 block">
              ۴ نقش ایزوله فعال ✓
            </strong>
          </div>
          <ShieldCheck size={24} className="text-emerald-600" />
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Interactive Pharmacy Bar Chart */}
        <div className="lg:col-span-7 bg-white dark:bg-[#1f0714] rounded-3xl p-6 border-2 border-[#ecd3e5] dark:border-[#590d22] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#f3e5f0] dark:border-[#590d22]">
            <h3 className="text-sm sm:text-base font-black text-[#38040e] dark:text-white flex items-center gap-2">
              <Crown size={17} className="text-[#f72585]" />
              <span>نمودار عملکرد داروخانه‌های شهرستان تفت</span>
            </h3>
            <div className="flex flex-wrap gap-1.5 text-xs">
              {onInspectPharmacy && (
                <button
                  type="button"
                  onClick={() => onInspectPharmacy()}
                  className="px-3 py-1 rounded-xl font-black bg-[#fdf0f7] dark:bg-[#38040e] text-[#f72585] border border-[#ecd3e5] dark:border-[#7209b7] hover:bg-[#f72585] hover:text-white transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <Eye size={13} />
                  <span>مشاهده وضعیت داروخانه‌ها</span>
                </button>
              )}
              <button
                onClick={() => setSelectedMetric('revenue')}
                className={`px-3 py-1 rounded-xl font-bold cursor-pointer ${
                  selectedMetric === 'revenue'
                    ? 'bg-[#7209b7] text-white'
                    : 'bg-[#faf4f8] dark:bg-[#250918] text-[#590d22] dark:text-[#d8b4cc]'
                }`}
              >
                حجم ریالی
              </button>
              <button
                onClick={() => setSelectedMetric('orders')}
                className={`px-3 py-1 rounded-xl font-bold cursor-pointer ${
                  selectedMetric === 'orders'
                    ? 'bg-[#7209b7] text-white'
                    : 'bg-[#faf4f8] dark:bg-[#250918] text-[#590d22] dark:text-[#d8b4cc]'
                }`}
              >
                تعداد نسخه
              </button>
            </div>
          </div>

          <div className="space-y-3">
            {pharmacyPerf.map((item) => {
              const ratio =
                selectedMetric === 'revenue'
                  ? Math.max(8, Math.round((item.volume / maxVolume) * 100))
                  : Math.max(8, Math.round((item.orderCount / maxOrders) * 100));

              return (
                <div
                  key={item.id}
                  onClick={() => onInspectPharmacy && onInspectPharmacy(item.id)}
                  className={`space-y-1 ${onInspectPharmacy ? 'cursor-pointer group' : ''}`}
                >
                  <div className="flex justify-between text-xs font-bold text-[#38040e] dark:text-white">
                    <span className="flex items-center gap-1.5 group-hover:text-[#f72585] transition-colors">
                      <span>{item.name}</span>
                      {onInspectPharmacy && <Eye size={12} className="text-[#7209b7] dark:text-[#f72585] opacity-70 group-hover:opacity-100" />}
                    </span>
                    <span className="text-[#f72585]">
                      {selectedMetric === 'revenue'
                        ? `${item.volume.toLocaleString('fa-IR')} تومان`
                        : `${item.orderCount} سفارش`}
                    </span>
                  </div>
                  <div className="w-full h-3.5 rounded-full bg-[#faf4f8] dark:bg-[#2b091f] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#590d22] via-[#7209b7] to-[#f72585] transition-all duration-500"
                      style={{ width: `${ratio}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Revenue Model Streams Breakdown */}
        <div className="lg:col-span-5 bg-white dark:bg-[#1f0714] rounded-3xl p-6 border-2 border-[#ecd3e5] dark:border-[#590d22] space-y-4">
          <div className="pb-3 border-b border-[#f3e5f0] dark:border-[#590d22]">
            <h3 className="text-sm sm:text-base font-black text-[#38040e] dark:text-white flex items-center gap-2">
              <Coins size={17} className="text-[#7209b7]" />
              <span>تفکیک جریان‌های درآمدی مدل کسب‌وکار</span>
            </h3>
          </div>

          <div className="space-y-3">
            {revenueStreams.map((stream) => (
              <div
                key={stream.label}
                className="p-3.5 rounded-2xl bg-[#FCF9F5] dark:bg-[#250918] border border-[#ecd3e5] dark:border-[#590d22] space-y-1.5"
              >
                <div className="flex justify-between text-xs font-black text-[#38040e] dark:text-white">
                  <span>{stream.label}</span>
                  <span>{stream.amount.toLocaleString('fa-IR')} ت</span>
                </div>
                <div className="w-full h-2 rounded-full bg-white dark:bg-[#1f0714] overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${stream.percent}%`, backgroundColor: stream.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* RBAC Security & Isolation Matrix Table */}
      <div className="bg-white dark:bg-[#1f0714] rounded-3xl p-6 border-2 border-[#ecd3e5] dark:border-[#590d22] space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-[#f3e5f0] dark:border-[#590d22]">
          <h3 className="text-sm sm:text-base font-black text-[#38040e] dark:text-white flex items-center gap-2">
            <Lock size={17} className="text-[#f72585]" />
            <span>ماتریس ممیزی دسترسی و ایزوله‌سازی نقش‌ها (RBAC)</span>
          </h3>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-[#ecd3e5] dark:border-[#590d22]">
          <table className="w-full text-right text-xs">
            <thead className="bg-[#f7eef7] dark:bg-[#2b091f] text-[#38040e] dark:text-white font-black">
              <tr>
                <th className="p-3">نقش کاربری</th>
                <th className="p-3">پنل‌های مجاز</th>
                <th className="p-3">محدودیت‌های اعمال‌شده</th>
                <th className="p-3">وضعیت امنیتی</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f3e5f0] dark:divide-[#590d22]">
              <tr>
                <td className="p-3 font-black text-[#590d22] dark:text-[#f72585]">بیمار / کاربر</td>
                <td className="p-3">جستجوی دارو، ثبت نسخه، رهگیری خواندنی، پروفایل، چت امن</td>
                <td className="p-3">بدون دسترسی به پنل داروخانه/اپراتور/ادمین؛ عدم تغییر دستی وضعیت سفارش</td>
                <td className="p-3 font-bold text-emerald-700 dark:text-emerald-400">ایزوله کامل ✓</td>
              </tr>
              <tr>
                <td className="p-3 font-black text-[#590d22] dark:text-[#f72585]">داروخانه</td>
                <td className="p-3">پنل تریاژ، تایید دوز و موجودی، پیشبرد گام، فاکتور و چت امن</td>
                <td className="p-3">بدون دسترسی به آمار مالی کل پلتفرم یا پنل ادمین</td>
                <td className="p-3 font-bold text-emerald-700 dark:text-emerald-400">ایزوله کامل ✓</td>
              </tr>
              <tr>
                <td className="p-3 font-black text-[#590d22] dark:text-[#f72585]">اپراتور مرکز</td>
                <td className="p-3">صف بازبینی OCR، کنترل مغایرت بیمه، پایش SLA و چت پشتیبانی</td>
                <td className="p-3">بدون دسترسی به ویرایش تنظیمات کلان مالی مدیر</td>
                <td className="p-3 font-bold text-emerald-700 dark:text-emerald-400">ایزوله کامل ✓</td>
              </tr>
              <tr>
                <td className="p-3 font-black text-[#590d22] dark:text-[#f72585]">مدیر سایت</td>
                <td className="p-3">KPI کلان، تحلیل درآمد، مشاهده فقط‌خواندنی داروخانه‌ها و ممیزی RBAC</td>
                <td className="p-3">دسترسی فقط‌خواندنی به داروخانه‌ها (بدون امکان تغییر مراحل یا تایید دوز)</td>
                <td className="p-3 font-bold text-emerald-700 dark:text-emerald-400">ایزوله کامل ✓</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
