import {
  DrugCatalogItem,
  OperatorVerificationTicket,
  PatientProfile,
  SecureChatMessage,
  UserRole,
} from '../types/pharmacy';

/**
 * Searchable local drug & OTC catalog for Taft pharmacies.
 * Used by both client Estimator and server `/api/drugs/search` verification.
 */
export const TAFT_DRUG_CATALOG: DrugCatalogItem[] = [
  {
    id: 'drug-amox-500',
    brandNameFa: 'کپسول آموکسی‌سیلین ۵۰۰ میلی‌گرم',
    genericNameEn: 'Amoxicillin 500mg',
    category: 'آنتی‌بیوتیک',
    dosage: '500mg',
    form: 'کپسول (بسته ۲۰ عددی)',
    unitPrice: 68000,
    insuranceCoverageRate: 0.7,
    requiresRx: true,
    availablePharmacyIds: ['mahmoudi', 'biuki', 'davani', 'dehghani', 'beheshti', 'sadeghi'],
    stockStatus: 'in_stock',
  },
  {
    id: 'drug-losartan-50',
    brandNameFa: 'قرص لوزارتان پتاسیم ۵۰ میلی‌گرم',
    genericNameEn: 'Losartan 50mg',
    category: 'قلبی و فشار خون',
    dosage: '50mg',
    form: 'قرص (بسته ۳۰ عددی)',
    unitPrice: 95000,
    insuranceCoverageRate: 0.7,
    requiresRx: true,
    availablePharmacyIds: ['mahmoudi', 'biuki', 'davani', 'dehghani', 'beheshti'],
    stockStatus: 'in_stock',
  },
  {
    id: 'drug-atorva-20',
    brandNameFa: 'قرص آتورواستاتین ۲۰ میلی‌گرم',
    genericNameEn: 'Atorvastatin 20mg',
    category: 'چربی خون',
    dosage: '20mg',
    form: 'قرص (بسته ۳۰ عددی)',
    unitPrice: 120000,
    insuranceCoverageRate: 0.65,
    requiresRx: true,
    availablePharmacyIds: ['mahmoudi', 'biuki', 'davani', 'beheshti'],
    stockStatus: 'in_stock',
  },
  {
    id: 'drug-metformin-500',
    brandNameFa: 'قرص متفورمین ۵۰۰ میلی‌گرم',
    genericNameEn: 'Metformin 500mg',
    category: 'دیابت و قند خون',
    dosage: '500mg',
    form: 'قرص (بسته ۵۰ عددی)',
    unitPrice: 82000,
    insuranceCoverageRate: 0.75,
    requiresRx: true,
    availablePharmacyIds: ['mahmoudi', 'biuki', 'davani', 'dehghani', 'sadeghi'],
    stockStatus: 'in_stock',
  },
  {
    id: 'drug-lantus-pen',
    brandNameFa: 'قلم انسولین گلارژین (لانتوس)',
    genericNameEn: 'Insulin Glargine Lantus',
    category: 'دیابت و داروهای خاص',
    dosage: '100 IU/ml',
    form: 'قلم تزریقی',
    unitPrice: 520000,
    insuranceCoverageRate: 0.8,
    requiresRx: true,
    availablePharmacyIds: ['biuki', 'beheshti', 'mahmoudi'],
    stockStatus: 'low_stock',
  },
  {
    id: 'drug-pantoprazole-40',
    brandNameFa: 'قرص پنتوپرازول ۴۰ میلی‌گرم',
    genericNameEn: 'Pantoprazole 40mg',
    category: 'گوارشی',
    dosage: '40mg',
    form: 'قرص انتریک (بسته ۲۸ عددی)',
    unitPrice: 110000,
    insuranceCoverageRate: 0.65,
    requiresRx: true,
    availablePharmacyIds: ['mahmoudi', 'biuki', 'davani', 'dehghani', 'sadeghi'],
    stockStatus: 'in_stock',
  },
  {
    id: 'drug-salbutamol-spray',
    brandNameFa: 'اسپری تنفسی سالبوتامول ۱۰۰ میکروگرم',
    genericNameEn: 'Salbutamol Inhaler',
    category: 'تنفسی و آسم',
    dosage: '100mcg',
    form: 'اسپری استنشاقی',
    unitPrice: 140000,
    insuranceCoverageRate: 0.7,
    requiresRx: true,
    availablePharmacyIds: ['biuki', 'davani', 'beheshti'],
    stockStatus: 'in_stock',
  },
  {
    id: 'drug-acetaminophen-codeine',
    brandNameFa: 'قرص استامینوفن کدئین ۳۰۰/۱۰',
    genericNameEn: 'Acetaminophen Codeine',
    category: 'مسکن',
    dosage: '300/10mg',
    form: 'قرص (بسته ۲۰ عددی)',
    unitPrice: 45000,
    insuranceCoverageRate: 0.5,
    requiresRx: true,
    availablePharmacyIds: ['mahmoudi', 'biuki', 'davani', 'dehghani', 'beheshti', 'sadeghi'],
    stockStatus: 'in_stock',
  },
  {
    id: 'drug-vitd3-50000',
    brandNameFa: 'کپسول ژله‌ای ویتامین D3 ۵۰۰۰۰',
    genericNameEn: 'Vitamin D3 50000 IU',
    category: 'مکمل و ویتامین (OTC)',
    dosage: '50000 IU',
    form: 'سافت‌ژل (بسته ۱۰ عددی)',
    unitPrice: 75000,
    insuranceCoverageRate: 0,
    requiresRx: false,
    availablePharmacyIds: ['mahmoudi', 'biuki', 'davani', 'dehghani', 'beheshti', 'sadeghi'],
    stockStatus: 'in_stock',
  },
  {
    id: 'drug-glucosamine',
    brandNameFa: 'کپسول گلوکوزامین کندرویتین مفاصل',
    genericNameEn: 'Glucosamine Chondroitin',
    category: 'ارتوپدی و مکمل',
    dosage: '1500mg',
    form: 'قرص (بسته ۶۰ عددی)',
    unitPrice: 420000,
    insuranceCoverageRate: 0.25,
    requiresRx: false,
    availablePharmacyIds: ['mahmoudi', 'dehghani', 'biuki'],
    stockStatus: 'in_stock',
  },
];

/**
 * Public UI metadata for the 4 isolated Demo Roles.
 * Actual credential verification happens on the server (`/api/auth/login`).
 */
export interface RoleLoginMetadata {
  role: UserRole;
  titleFa: string;
  subtitleFa: string;
  demoUsername: string;
  demoPasscodeHint: string;
  badgeText: string;
  isolationRule: string;
}

export const DEMO_ROLES_METADATA: RoleLoginMetadata[] = [
  {
    role: 'patient',
    titleFa: 'کاربر / بیمار تفت',
    subtitleFa: 'جستجوی دارو، تخمین هزینه، ثبت نسخه، رهگیری خواندنی و پروفایل',
    demoUsername: '984210',
    demoPasscodeHint: 'Patient1404',
    badgeText: 'کد سلامت #984210',
    isolationRule: 'دسترسی صرفاً به کارتابل بیمار؛ بدون دسترسی به پنل داروخانه، اپراتور یا مدیر',
  },
  {
    role: 'pharmacy',
    titleFa: 'داروخانه همکار تفت',
    subtitleFa: 'تأیید بالینی دوز، کنترل موجودی، صدور فاکتور و پیشبرد گام سفارش',
    demoUsername: '100201',
    demoPasscodeHint: 'Pharm1404',
    badgeText: 'داروخانه دکتر محمودی',
    isolationRule: 'دسترسی اختصاصی به تریاژ داروخانه و گفت‌وگوی امن با بیمار',
  },
  {
    role: 'operator',
    titleFa: 'اپراتور مرکز پایش',
    subtitleFa: 'اعتبارسنجی نسخه‌های OCR، پایش SLA باجه ۲ دقیقه‌ای و رفع خطای بیمه',
    demoUsername: '200301',
    demoPasscodeHint: 'Oper1404',
    badgeText: 'اپراتور شیفت تفت',
    isolationRule: 'نظارت عملیاتی و اعتبارسنجی کیفیت بدون امکان تغییر تنظیمات مالی کلان',
  },
  {
    role: 'admin',
    titleFa: 'مدیر کل سامانه',
    subtitleFa: 'تحلیل درآمد، چارت عملکرد داروخانه‌ها و ممیزی ایزوله‌سازی نقش‌ها',
    demoUsername: '900100',
    demoPasscodeHint: 'Admin1404',
    badgeText: 'مدیریت پلتفرم',
    isolationRule: 'دسترسی به آمار کلان، مدل درآمدی و ممیزی امنیتی سیستم',
  },
];

export const DEFAULT_PATIENT_PROFILE: PatientProfile = {
  fullName: 'محمدجواد دهقانی تفتی',
  nationalId: '4430541234',
  phoneNumber: '09131234567',
  neighborhood: 'تفت، خیابان ساحلی، کوچه گلستان',
  insuranceType: 'tamin',
  patientCode: '984210',
};

export const INITIAL_SECURE_MESSAGES: SecureChatMessage[] = [
  {
    id: 'msg-1',
    orderId: 'DFT-9842',
    trackingCode: 'DFT-9842',
    senderRole: 'pharmacy',
    senderLabel: 'دکتر محمودی (داروساز مسئول)',
    content: 'با سلام؛ اقلام نسخه DFT-9842 در انبار موجود است و با پوشش ۷۰٪ بیمه تأمین اجتماعی محاسبه شد.',
    timestamp: '۱۰:۱۲',
  },
  {
    id: 'msg-2',
    orderId: 'DFT-9842',
    trackingCode: 'DFT-9842',
    senderRole: 'patient',
    senderLabel: 'بیمار (#984210)',
    content: 'ممنون آقای دکتر. آیا کپسول آموکسی‌سیلین تولید داخل و با تاریخ انقضای معتبر بسته‌بندی شده است؟',
    timestamp: '۱۰:۱۴',
  },
];

export const INITIAL_OPERATOR_TICKETS: OperatorVerificationTicket[] = [
  {
    id: 'OP-401',
    orderId: 'DFT-9842',
    trackingCode: 'DFT-9842',
    pharmacyName: 'داروخانه دکتر محمودی',
    issueType: 'insurance_mismatch',
    issueTitle: 'تطبیق کد رهگیری بیمه تأمین اجتماعی و طرح اقساط ۳ ماهه',
    severity: 'normal',
    status: 'verified',
    createdAt: '۱۲ دقیقه پیش',
  },
  {
    id: 'OP-402',
    orderId: 'DFT-6530',
    trackingCode: 'DFT-6530',
    pharmacyName: 'داروخانه دکتر دهقانی',
    issueType: 'ocr_review',
    issueTitle: 'بازبینی کیفیت تصویر نسخه کاغذی و تأیید قلم مکمل ارتوپدی',
    severity: 'high',
    status: 'pending',
    createdAt: '۴ دقیقه پیش',
  },
  {
    id: 'OP-403',
    orderId: 'DFT-7721',
    trackingCode: 'DFT-7721',
    pharmacyName: 'داروخانه دکتر دوانی',
    issueType: 'delivery_sla',
    issueTitle: 'کنترل زمان آماده‌سازی باجه ۲ دقیقه‌ای برای تحویل شبانه',
    severity: 'normal',
    status: 'pending',
    createdAt: '۱۸ دقیقه پیش',
  },
];

/**
 * Competitor comparison matrix data for Digital Dossier ("چرا ما را انتخاب کنید؟")
 */
export interface CompetitorMatrixRow {
  criterion: string;
  noskheYar: string;
  traditionalTaft: string;
  snappDoctor: string;
  tapsiDaroo: string;
  snappFood: string;
  postalPharmacies: string;
  advantageNote: string;
}

export const COMPETITOR_MATRIX_ROWS: CompetitorMatrixRow[] = [
  {
    criterion: 'پوشش فعال شهرستان تفت و روستاها',
    noskheYar: '۱۰۰٪ فعال (۶ داروخانه)',
    traditionalTaft: 'فقط مراجعه حضوری',
    snappDoctor: 'غیرفعال (خارج محدوده)',
    tapsiDaroo: 'غیرفعال (بدون ناوگان)',
    snappFood: 'فروشگاه صفر در تفت',
    postalPharmacies: 'پستی ۳ روزه از تهران',
    advantageNote: 'تنها پلتفرم بومی متصل به شبکه داروخانه‌های واقعی تفت',
  },
  {
    criterion: 'زمان تحویل و صف انتظار',
    noskheYar: 'زیر ۲ دقیقه باجه اکسپرس / پیک ۳۰ دقیقه‌ای',
    traditionalTaft: '۳۵ تا ۶۰ دقیقه صف',
    snappDoctor: 'غیرقابل ثبت در تفت',
    tapsiDaroo: 'غیرقابل ثبت در تفت',
    snappFood: 'عدم پشتیبانی نسخه',
    postalPharmacies: '۴۸ تا ۷۲ ساعت انتظار پستی',
    advantageNote: 'کاهش ۹۵ درصدی زمان معطلی در داروخانه',
  },
  {
    criterion: 'اعتبارسنجی و OCR نسخه تجویزی',
    noskheYar: 'کد بیمه + هوش مصنوعی OCR + تایید داروساز',
    traditionalTaft: 'بررسی صرفاً حضوری',
    snappDoctor: 'محدود به کلان‌شهرها',
    tapsiDaroo: 'عدم سرویس در تفت',
    snappFood: 'فقط اقلام بهداشتی (OTC)',
    postalPharmacies: 'محدودیت ارسال داروهای یخچالی/نسخه‌ای',
    advantageNote: 'کاهش خطا و جلوگیری از مراجعات بی‌نتیجه به دلیل کسری انبار',
  },
  {
    criterion: 'شفافیت قیمت و محاسبه بیمه پیش از خروج',
    noskheYar: 'پیش‌فاکتور شفاف + ماشین‌حساب برخط',
    traditionalTaft: 'اعلام قیمت پای صندوق (شوک مالی)',
    snappDoctor: 'عدم پوشش تفت',
    tapsiDaroo: 'عدم پوشش تفت',
    snappFood: 'بدون اتصال به بیمه پایه',
    postalPharmacies: 'قیمت آزاد + هزینه پستی سنگین',
    advantageNote: 'شفافیت کامل سهم بیمه، حق سرویس و سهم بیمار قبل از مراجعه',
  },
  {
    criterion: 'تسهیلات اقساطی (BNPL) و صندوق مهربانی',
    noskheYar: 'تقسیط ۲ تا ۱۲ ماهه + خیریه محلی',
    traditionalTaft: 'تسویه نقدی فوری',
    snappDoctor: 'محدود',
    tapsiDaroo: 'ندارد',
    snappFood: 'محدود به اعتبار عمومی',
    postalPharmacies: 'فاقد صندوق حمایتی بومی',
    advantageNote: 'پاسخ مستقیم به فشار مالی بیماران مزمن و سالمندان تفت',
  },
  {
    criterion: 'حفظ حریم خصوصی و گفت‌وگوی ضد دور زدن',
    noskheYar: 'کد عددی ناشناس + چت امن بدون افشای شماره',
    traditionalTaft: 'فراخوانی نام بیمار در سالن شلوغ',
    snappDoctor: 'ثبت نام کامل',
    tapsiDaroo: 'عدم سرویس',
    snappFood: 'فقط ردیابی پیک',
    postalPharmacies: 'تلفنی سنتی',
    advantageNote: 'حفاظت از کرامت بیمار در شهر کوچک و تضمین تراکنش درون پلتفرم',
  },
];
