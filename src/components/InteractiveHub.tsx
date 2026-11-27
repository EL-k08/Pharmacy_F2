import React, { useState, useEffect, useRef } from 'react';
import {
  Activity,
  Send,
  Users,
  Store,
  Calculator,
  ArrowRight,
  ChevronLeft,
  ChevronDown,
  LayoutDashboard,
  Search,
  MessageSquareLock,
  Headset,
  Crown,
  LogOut,
  User,
  Check,
} from 'lucide-react';
import { DemoLogin } from './DemoLogin';
import { LiveTrackingSection } from './LiveTrackingSection';
import { PrescriptionSection } from './PrescriptionSection';
import { LiveOrderQueue } from './LiveOrderQueue';
import { PharmacyAdminPanel } from './PharmacyAdminPanel';
import { ServicesSection } from './ServicesSection';
import { DrugCostEstimator } from './DrugCostEstimator';
import { PatientDashboard } from './PatientDashboard';
import { OperatorDashboard } from './OperatorDashboard';
import { AdminDashboard } from './AdminDashboard';
import { SecureMessagingPanel } from './SecureMessagingPanel';
import {
  AuthSession,
  MedicationItem,
  PatientProfile,
  PrescriptionOrder,
  PrescriptionType,
  SecureChatMessage,
  UserRole,
} from '../types/pharmacy';
import { TAFT_PHARMACIES } from '../data/taftData';

export type InteractiveTabId =
  | 'dashboard'
  | 'estimator'
  | 'prescription'
  | 'tracking'
  | 'queue'
  | 'services'
  | 'pharmacy'
  | 'operator'
  | 'admin'
  | 'chat';

interface InteractiveHubProps {
  onBackToHome: () => void;
  authSession: AuthSession | null;
  onLoginSuccess: (session: AuthSession) => void;
  onSwitchRole: (role: UserRole, pharmacyId?: string) => Promise<void>;
  onLogout: () => void;
  patientCode: string;
  patientProfile: PatientProfile;
  onUpdateProfile: (profile: PatientProfile) => void;
  orders: PrescriptionOrder[];
  activeTrackingOrder: PrescriptionOrder | null;
  focusedPharmacyId: string;
  chatMessages: SecureChatMessage[];
  onSendChatMessage: (msg: SecureChatMessage) => void;
  onOrderCreated: (newOrder: PrescriptionOrder, triggerInstallmentModal?: boolean) => void;
  onOpenInstallmentForOrder: (order: PrescriptionOrder) => void;
  onUpdateOrderStatus: (orderId: string, newStepIndex: number) => void;
  onSelectOrderToTrack: (order: PrescriptionOrder) => void;
  initialTab?: InteractiveTabId;
  initialRxMode?: PrescriptionType;
  navigationNonce?: number;
  lang?: 'fa' | 'en';
}

export const InteractiveHub: React.FC<InteractiveHubProps> = ({
  onBackToHome,
  authSession,
  onLoginSuccess,
  onSwitchRole,
  onLogout,
  patientCode,
  patientProfile,
  onUpdateProfile,
  orders,
  activeTrackingOrder,
  focusedPharmacyId,
  chatMessages,
  onSendChatMessage,
  onOrderCreated,
  onOpenInstallmentForOrder,
  onUpdateOrderStatus,
  onSelectOrderToTrack,
  initialTab = 'dashboard',
  initialRxMode = 'electronic_code',
  navigationNonce = 0,
  lang = 'fa',
}) => {
  const [prefilledMeds, setPrefilledMeds] = useState<MedicationItem[] | null>(null);
  const [prefilledTotal, setPrefilledTotal] = useState<number | null>(null);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState<boolean>(false);
  const [isSwitchingRole, setIsSwitchingRole] = useState<boolean>(false);
  const [adminInspectedPharmacyId, setAdminInspectedPharmacyId] = useState<string>(focusedPharmacyId);
  const userMenuRef = useRef<HTMLDivElement>(null);

  const getDefaultTabForRole = (role: UserRole): InteractiveTabId => {
    switch (role) {
      case 'patient':
        return ['dashboard', 'estimator', 'prescription', 'tracking', 'queue', 'services', 'chat'].includes(initialTab)
          ? initialTab
          : 'dashboard';
      case 'pharmacy':
        return 'pharmacy';
      case 'operator':
        return 'operator';
      case 'admin':
        return 'admin';
    }
  };

  const [activeTab, setActiveTab] = useState<InteractiveTabId>(
    authSession ? getDefaultTabForRole(authSession.role) : 'dashboard'
  );

  useEffect(() => {
    if (authSession) {
      setActiveTab(getDefaultTabForRole(authSession.role));
    }
  }, [authSession?.role, authSession?.assignedPharmacyId, authSession?.username, initialTab, navigationNonce]);

  // Close top "کاربران" dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setIsUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Require OTP login before entering any panel
  if (!authSession) {
    return (
      <DemoLogin
        onLoginSuccess={onLoginSuccess}
        onBackToHome={onBackToHome}
        lang={lang}
      />
    );
  }

  const handleSelectRoleFromMenu = async (role: UserRole, pharmacyId?: string) => {
    setIsSwitchingRole(true);
    try {
      await onSwitchRole(role, pharmacyId);
      setIsUserMenuOpen(false);
    } finally {
      setIsSwitchingRole(false);
    }
  };

  // Strictly role-scoped navigation tabs
  const ROLE_TABS: Record<
    UserRole,
    { id: InteractiveTabId; title: string; icon: React.ElementType }[]
  > = {
    patient: [
      { id: 'dashboard', title: lang === 'fa' ? 'پروفایل بیمار' : 'Patient Profile', icon: LayoutDashboard },
      { id: 'estimator', title: lang === 'fa' ? 'جستجوی دارو' : 'Drug Search', icon: Search },
      { id: 'prescription', title: lang === 'fa' ? 'ثبت نسخه' : 'Prescription', icon: Send },
      { id: 'tracking', title: lang === 'fa' ? 'پایش زنده نوبت' : 'Live Tracking', icon: Activity },
      { id: 'queue', title: lang === 'fa' ? 'تاریخچه سفارشات' : 'Order History', icon: Users },
      { id: 'chat', title: lang === 'fa' ? 'گفت‌وگوی امن' : 'Secure Chat', icon: MessageSquareLock },
      { id: 'services', title: lang === 'fa' ? 'خدمات اقساط و مکمل' : 'Services', icon: Calculator },
    ],
    pharmacy: [
      { id: 'pharmacy', title: lang === 'fa' ? 'پنل تریاژ داروخانه' : 'Pharmacy Panel', icon: Store },
      { id: 'chat', title: lang === 'fa' ? 'گفت‌وگوی امن با بیمار' : 'Patient Chat', icon: MessageSquareLock },
    ],
    operator: [
      { id: 'operator', title: lang === 'fa' ? 'داشبورد اپراتور مرکز پایش' : 'Operator Desk', icon: Headset },
      { id: 'chat', title: lang === 'fa' ? 'پشتیبانی امن سفارشات' : 'Support Chat', icon: MessageSquareLock },
    ],
    admin: [
      { id: 'admin', title: lang === 'fa' ? 'داشبورد مدیر کل و آمار' : 'Admin Console', icon: Crown },
      { id: 'pharmacy', title: lang === 'fa' ? 'وضعیت داروخانه‌ها' : 'Pharmacies Status', icon: Store },
    ],
  };

  const TABS = ROLE_TABS[authSession.role];
  const roleLabelMap: Record<UserRole, string> = {
    patient: 'کاربر / بیمار',
    pharmacy: 'داروخانه',
    operator: 'اپراتور',
    admin: 'مدیر کل',
  };

  const safeActiveTab = TABS.some((t) => t.id === activeTab) ? activeTab : TABS[0].id;
  const activePharmacyLockedId = authSession.assignedPharmacyId || focusedPharmacyId;

  return (
    <div className="py-6 px-4 sm:px-6 lg:px-8 max-w-[1400px] mx-auto">
      {/* TOP BAR WITH "کاربران" ROLE SWITCHER DROPDOWN */}
      <div className="relative z-50 mb-6 bg-white dark:bg-[#1f0714] rounded-3xl px-5 py-3.5 border-2 border-[#ecd3e5] dark:border-[#590d22] shadow-sm flex flex-wrap items-center justify-between gap-3">
        {/* Top Role Dropdown Trigger ("کاربران") */}
        <div className="relative z-50" ref={userMenuRef}>
          <button
            type="button"
            onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
            disabled={isSwitchingRole}
            className="flex items-center gap-3 py-1.5 px-3 rounded-2xl bg-[#faf4f8] dark:bg-[#250918] border border-[#e0b1cb] dark:border-[#7209b7] hover:border-[#f72585] transition-all cursor-pointer"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#590d22] to-[#7209b7] text-white flex items-center justify-center text-xs font-black shrink-0">
              {authSession.role === 'patient' && <User size={15} />}
              {authSession.role === 'pharmacy' && <Store size={15} />}
              {authSession.role === 'operator' && <Headset size={15} />}
              {authSession.role === 'admin' && <Crown size={15} />}
            </div>

            <div className="text-right">
              <div className="flex items-center gap-1.5">
                <span className="text-[11px] font-black text-[#f72585]">کاربران</span>
                <span className="text-stone-300 dark:text-stone-600">•</span>
                <strong className="text-xs font-black text-[#38040e] dark:text-white">
                  {authSession.displayName}
                </strong>
              </div>
              <span className="text-[10px] font-bold text-[#6e5564] dark:text-[#d8b4cc] block">
                {roleLabelMap[authSession.role]}
              </span>
            </div>

            <ChevronDown
              size={15}
              className={`text-[#7209b7] dark:text-[#f72585] transition-transform ${
                isUserMenuOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {/* Dropdown Menu Matching "بخش عنوان کاربران برای لاگین.png" */}
          {isUserMenuOpen && (
            <div className="absolute top-full right-0 mt-2 w-72 max-h-[75vh] overflow-y-auto bg-white dark:bg-[#1f0714] rounded-2xl p-2 border-2 border-[#ecd3e5] dark:border-[#590d22] shadow-2xl z-[100] text-right">
              <div className="px-3 py-1.5 text-[11px] font-black text-[#6e5564] dark:text-[#d8b4cc] border-b border-[#f3e5f0] dark:border-[#590d22] mb-1">
                تغییر نقش کاربری
              </div>

              {/* Core 3 Roles */}
              <button
                type="button"
                onClick={() => handleSelectRoleFromMenu('patient')}
                className={`w-full p-2.5 rounded-xl flex items-center justify-between text-xs transition-colors cursor-pointer ${
                  authSession.role === 'patient'
                    ? 'bg-[#fdf0f7] dark:bg-[#38040e] text-[#f72585] font-black'
                    : 'hover:bg-[#faf4f8] dark:hover:bg-[#250918] text-[#38040e] dark:text-white font-bold'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-lg bg-pink-100 dark:bg-pink-950/60 text-[#f72585] flex items-center justify-center">
                    <User size={14} />
                  </span>
                  <span>کاربر / بیمار</span>
                </div>
                {authSession.role === 'patient' && <Check size={14} className="text-[#f72585]" />}
              </button>

              <button
                type="button"
                onClick={() => handleSelectRoleFromMenu('operator')}
                className={`w-full p-2.5 rounded-xl flex items-center justify-between text-xs transition-colors cursor-pointer ${
                  authSession.role === 'operator'
                    ? 'bg-[#fdf0f7] dark:bg-[#38040e] text-[#f72585] font-black'
                    : 'hover:bg-[#faf4f8] dark:hover:bg-[#250918] text-[#38040e] dark:text-white font-bold'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-lg bg-purple-100 dark:bg-purple-950/60 text-[#7209b7] flex items-center justify-center">
                    <Headset size={14} />
                  </span>
                  <span>اپراتور مرکز پایش</span>
                </div>
                {authSession.role === 'operator' && <Check size={14} className="text-[#f72585]" />}
              </button>

              <button
                type="button"
                onClick={() => handleSelectRoleFromMenu('admin')}
                className={`w-full p-2.5 rounded-xl flex items-center justify-between text-xs transition-colors cursor-pointer ${
                  authSession.role === 'admin'
                    ? 'bg-[#fdf0f7] dark:bg-[#38040e] text-[#f72585] font-black'
                    : 'hover:bg-[#faf4f8] dark:hover:bg-[#250918] text-[#38040e] dark:text-white font-bold'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-lg bg-amber-100 dark:bg-amber-950/60 text-amber-600 flex items-center justify-center">
                    <Crown size={14} />
                  </span>
                  <span>مدیر کل سامانه</span>
                </div>
                {authSession.role === 'admin' && <Check size={14} className="text-[#f72585]" />}
              </button>

              {/* Individual Taft Pharmacies (Isolated per Pharmacy) */}
              <div className="mt-1.5 pt-1.5 border-t border-[#f3e5f0] dark:border-[#590d22]">
                <div className="px-3 py-1 text-[10px] font-black text-[#7209b7] dark:text-[#e0b1cb]">
                  داروخانه‌های همکار تفت
                </div>
                <div className="max-h-60 overflow-y-auto space-y-0.5">
                  {TAFT_PHARMACIES.map((pharm) => {
                    const isSelectedPharmacy =
                      authSession.role === 'pharmacy' && authSession.assignedPharmacyId === pharm.id;
                    return (
                      <button
                        key={pharm.id}
                        type="button"
                        onClick={() => handleSelectRoleFromMenu('pharmacy', pharm.id)}
                        className={`w-full p-2 rounded-xl flex items-center justify-between text-xs transition-colors cursor-pointer ${
                          isSelectedPharmacy
                            ? 'bg-[#fdf0f7] dark:bg-[#38040e] text-[#f72585] font-black'
                            : 'hover:bg-[#faf4f8] dark:hover:bg-[#250918] text-[#38040e] dark:text-white font-bold'
                        }`}
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <Store size={13} className="text-[#7209b7] shrink-0" />
                          <span className="truncate">{pharm.name}</span>
                        </div>
                        {isSelectedPharmacy && <Check size={13} className="text-[#f72585] shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Logout Item */}
              <div className="mt-1.5 pt-1.5 border-t border-[#f3e5f0] dark:border-[#590d22]">
                <button
                  type="button"
                  onClick={() => {
                    setIsUserMenuOpen(false);
                    onLogout();
                  }}
                  className="w-full p-2.5 rounded-xl flex items-center justify-center gap-2 text-xs font-black text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 cursor-pointer"
                >
                  <LogOut size={14} />
                  <span>خروج از حساب / صفحه ورود</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Clean Top Right/Left Utility Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onBackToHome}
            className="py-2 px-3.5 rounded-xl bg-[#faf4f8] dark:bg-[#38040e] text-xs font-black text-[#590d22] dark:text-[#f72585] border border-[#e0b1cb] dark:border-[#7209b7] flex items-center gap-1.5 hover:opacity-90 cursor-pointer"
          >
            <ArrowRight size={14} />
            <span>صفحه اصلی</span>
          </button>
        </div>
      </div>

      {/* MOBILE TABS */}
      <div className="lg:hidden mb-5">
        <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isSelected = safeActiveTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-2 px-3 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 shrink-0 border ${
                  isSelected
                    ? 'bg-gradient-to-r from-[#590d22] to-[#7209b7] text-white border-transparent shadow-md'
                    : 'bg-white dark:bg-[#1f0714] text-[#2b091f] dark:text-[#d8b4cc] border-[#ecd3e5] dark:border-[#590d22]'
                }`}
              >
                <Icon size={14} />
                <span>{tab.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* DESKTOP SPLIT LAYOUT: IN RTL, lg:flex-row PLACES ASIDE ON THE RIGHT SIDE */}
      <div className="relative z-10 flex flex-col lg:flex-row lg:items-start lg:gap-8">
        {/* ROLE SIDE DOCK (Right side in RTL) */}
        <aside className="hidden lg:block w-68 shrink-0 sticky-right-sidebar sticky top-0 self-start z-20 pt-2 space-y-3 text-right">
          <div className="bg-white dark:bg-[#1f0714] rounded-3xl p-3 border-2 border-[#ecd3e5] dark:border-[#590d22] shadow-md space-y-2">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isSelected = safeActiveTab === tab.id;

              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full p-3 rounded-2xl text-right transition-all flex items-center justify-between border-2 cursor-pointer group ${
                    isSelected
                      ? 'bg-gradient-to-r from-[#590d22] to-[#7209b7] text-white border-transparent shadow-lg shadow-[#590d22]/20 scale-[1.02]'
                      : 'bg-[#faf4f8] dark:bg-[#250918]/60 text-[#2b091f] dark:text-[#d8b4cc] border-[#ecd3e5] dark:border-[#590d22] hover:bg-white dark:hover:bg-[#2b091f]'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div
                      className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                        isSelected
                          ? 'bg-white/20 text-white'
                          : 'bg-white dark:bg-[#1f0714] text-[#7209b7] dark:text-[#f72585] border border-[#ecd3e5] dark:border-[#590d22]'
                      }`}
                    >
                      <Icon size={16} />
                    </div>
                    <h4 className="text-xs font-black truncate">{tab.title}</h4>
                  </div>

                  <ChevronLeft
                    size={15}
                    className={`shrink-0 transition-transform ${
                      isSelected ? 'text-white translate-x-[-2px]' : 'text-stone-400 group-hover:translate-x-[-2px]'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </aside>

        {/* MAIN CONTENT AREA (Strictly Role-Gated) */}
        <main className="flex-1 min-w-0 relative z-10">
          {/* PATIENT ONLY VIEWS */}
          {authSession.role === 'patient' && safeActiveTab === 'dashboard' && (
            <PatientDashboard
              authToken={authSession.token}
              profile={patientProfile}
              onUpdateProfile={onUpdateProfile}
              orders={orders}
              activeOrder={activeTrackingOrder}
              onTrackOrder={(order) => {
                onSelectOrderToTrack(order);
                setActiveTab('tracking');
              }}
              onOpenInstallment={onOpenInstallmentForOrder}
              onGoToEstimator={() => setActiveTab('estimator')}
              onGoToPrescription={() => setActiveTab('prescription')}
            />
          )}

          {authSession.role === 'patient' && safeActiveTab === 'estimator' && (
            <DrugCostEstimator
              onTransferToPrescription={(meds, total) => {
                setPrefilledMeds(meds);
                setPrefilledTotal(total);
                setActiveTab('prescription');
              }}
            />
          )}

          {authSession.role === 'patient' && safeActiveTab === 'prescription' && (
            <PrescriptionSection
              patientCode={patientCode}
              initialRxMode={initialRxMode}
              navigationNonce={navigationNonce}
              prefilledMedications={prefilledMeds}
              prefilledTotal={prefilledTotal}
              onOrderCreated={(order, isInstallment) => {
                setPrefilledMeds(null);
                setPrefilledTotal(null);
                onOrderCreated(order, isInstallment);
              }}
              onOpenInstallmentForOrder={onOpenInstallmentForOrder}
              onNavigateToTracking={() => setActiveTab('tracking')}
            />
          )}

          {authSession.role === 'patient' && safeActiveTab === 'tracking' && (
            <LiveTrackingSection
              activeOrder={activeTrackingOrder}
              patientCode={patientCode}
              allOrders={orders}
              onSelectOrder={onSelectOrderToTrack}
              onGoToPrescription={() => setActiveTab('prescription')}
            />
          )}

          {authSession.role === 'patient' && safeActiveTab === 'queue' && (
            <LiveOrderQueue
              orders={orders}
              currentUserCode={patientCode}
              onSelectOrderToTrack={(order) => {
                onSelectOrderToTrack(order);
                setActiveTab('tracking');
              }}
              onOpenInstallment={onOpenInstallmentForOrder}
            />
          )}

          {authSession.role === 'patient' && safeActiveTab === 'services' && <ServicesSection />}

          {/* PHARMACY ONLY VIEW (Strictly locked to own pharmacy) */}
          {authSession.role === 'pharmacy' && safeActiveTab === 'pharmacy' && (
            <PharmacyAdminPanel
              orders={orders}
              selectedPharmacyId={activePharmacyLockedId}
              lockedPharmacyId={activePharmacyLockedId}
              onUpdateOrderStatus={onUpdateOrderStatus}
              onOpenInstallmentForOrder={onOpenInstallmentForOrder}
              lang={lang}
            />
          )}

          {/* OPERATOR ONLY VIEW */}
          {authSession.role === 'operator' && safeActiveTab === 'operator' && (
            <OperatorDashboard
              orders={orders}
              onApproveOrderDose={onUpdateOrderStatus}
            />
          )}

          {/* ADMIN ONLY VIEWS */}
          {authSession.role === 'admin' && safeActiveTab === 'admin' && (
            <AdminDashboard
              orders={orders}
              onInspectPharmacy={(pharmId) => {
                if (pharmId) setAdminInspectedPharmacyId(pharmId);
                setActiveTab('pharmacy');
              }}
            />
          )}

          {authSession.role === 'admin' && safeActiveTab === 'pharmacy' && (
            <PharmacyAdminPanel
              orders={orders}
              selectedPharmacyId={adminInspectedPharmacyId}
              readOnly={true}
              onUpdateOrderStatus={() => {}}
              lang={lang}
            />
          )}

          {/* SHARED SECURE MESSAGING (Strictly filtered per role / pharmacy) */}
          {authSession.role !== 'admin' && safeActiveTab === 'chat' && (
            <SecureMessagingPanel
              role={authSession.role}
              authToken={authSession.token}
              orders={
                authSession.role === 'patient'
                  ? orders.filter((o) => o.patientCode === patientCode)
                  : authSession.role === 'pharmacy'
                  ? orders.filter((o) => o.pharmacyId === activePharmacyLockedId)
                  : orders
              }
              messages={chatMessages}
              onSendMessage={onSendChatMessage}
            />
          )}
        </main>
      </div>
    </div>
  );
};
