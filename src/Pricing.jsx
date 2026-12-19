// FILE: src/Pricing.jsx
import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Check, Sparkles, Zap, Crown, ShieldCheck, 
  Phone, Mail, ArrowRight, Building2, Cpu,
  CreditCard, Fingerprint, ScanFace, X, CheckCircle2,
  Wifi, BellRing, Users, Briefcase, Smartphone, Shield,
  Globe, Share2, Headphones, Video, Megaphone
} from 'lucide-react';

// --- CONFIGURATION ---
const CONTACT_EMAIL = "support@paperbuddy.in";
const CONTACT_PHONE = "+91 97182 03533";
const WHATSAPP_NUMBER = "919718203533";

// --- ANIMATION VARIANTS ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 }
  }
};

const cardFadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { type: "spring", stiffness: 65, damping: 20 } 
  }
};

// --- SOFTWARE PRICING DATA (Annual Plans) ---
const pricingPlans = [
  {
    id: 'basic',
    name: 'Basic',
    tagline: 'Essential digital tools for small & growing schools.',
    price: '14,999',
    icon: <Zap size={28} />,
    gradient: 'from-blue-500 to-cyan-500',
    badge: null,
    popular: false,
    includesHeader: 'Core Features:',
    features: [
      'Normal Daily Student Attendance',
      'Student & Parent Mobile App',
      'Teacher Mobile App',
      'Daily Homework & Classwork Updates',
      'Digital Notice Board & Circulars',
      'Student & Class Directory Management',
      'Standard Fee Record Keeping',
      'Academic Calendar & Holiday List',
      'Instant Push Notifications & Alerts',
      'Secure Cloud Data Backup'
    ]
  },
  {
    id: 'intermediate',
    name: 'Intermediate',
    tagline: 'Complete academic & fee automation for modern schools.',
    price: '24,999',
    icon: <Sparkles size={28} />,
    gradient: 'from-blue-600 to-purple-600',
    badge: 'Most Popular',
    popular: true,
    includesHeader: 'Everything in Basic, plus:',
    features: [
      'Admin Web Dashboard & Analytics',
      'Online Fee Collection & Auto Receipts',
      'Automated Fee Defaulter Reminders',
      'Exam Creation, Marks & Digital Report Cards',
      'Study Material Upload (PDFs, Notes & Videos)',
      'Automated Timetable & Syllabus Tracker',
      'Staff Attendance & Leave Management',
      'Direct Teacher-Parent Communication',
      'Digital ID Card & Certificate Generator',
      'New Admission & Inquiry Management'
    ]
  },
  {
    id: 'advanced',
    name: 'Advanced',
    tagline: 'Full 5-app ecosystem with live tracking & smart hardware.',
    price: '29,999',
    icon: <Crown size={28} />,
    gradient: 'from-fuchsia-500 to-orange-500',
    badge: 'All-In-One OS',
    popular: false,
    includesHeader: 'Everything in Intermediate, plus:',
    features: [
      'Custom School Website Included (Domain charges separate)',
      'Driver App & Live GPS Bus Tracking',
      'Bus Arrival & Pickup Alerts for Parents',
      'RFID / Biometric Attendance Integration',
      'Automated HR & Staff Payroll System',
      'Office App (Hybrid QR File Tracking)',
      'Geofenced Location-Based Attendance',
      'Library & School Inventory Management',
      'Multi-Branch & Custom Role-Based Access',
      'Custom School Branding & Reports',
      'Dedicated Onboarding & Priority Support'
    ]
  }
];

// --- HARDWARE ATTENDANCE MACHINE DATA ---
const attendanceMachines = [
  {
    id: 'rfid',
    name: 'RFID Card Machine',
    subtitle: 'Tap & Go Smart ID Attendance',
    price: '4,999',
    icon: <CreditCard size={28} />,
    gradient: 'from-emerald-400 to-teal-500',
    badge: 'Best for Schools',
    features: [
      'Instant attendance via Student/Staff ID Card',
      'Ultra-fast scanning for zero morning queues',
      'Real-time cloud sync with PaperBuddy ERP',
      'Instant entry/exit push alert to parents',
      'Built-in Wi-Fi (no local PC required)'
    ],
    note: 'RFID ID cards are provided by PaperBuddy at a separate cost.'
  },
  {
    id: 'fingerprint',
    name: 'Fingerprint Machine',
    subtitle: 'Biometric Thumb Verification',
    price: '5,999',
    icon: <Fingerprint size={28} />,
    gradient: 'from-blue-500 to-indigo-600',
    badge: 'Zero Proxy',
    features: [
      '100% proxy-free biometric verification',
      'Ideal for Staff Payroll & senior students',
      'High-precision optical fingerprint sensor',
      'Auto late-mark & shift tracking in Admin App',
      'Built-in Wi-Fi & offline buffer backup'
    ],
    note: 'Supports both Students & Staff seamlessly.'
  },
  {
    id: 'face-id',
    name: 'Face ID Machine',
    subtitle: 'AI Contactless Face Recognition',
    price: '6,499',
    icon: <ScanFace size={28} />,
    gradient: 'from-purple-500 to-pink-600',
    badge: 'Most Advanced',
    features: [
      '100% contactless AI face recognition',
      'Sub-second recognition even in low light',
      'Eliminates card loss & proxy attendance',
      'Direct sync with Parent App & Staff Payroll',
      'Built-in Wi-Fi & live dashboard logs'
    ],
    note: 'Hygienic, fast & future-ready hardware.'
  }
];

// --- PAYROLL SOFTWARE APPS DATA (WITH MACHINE) ---
const payrollAppFeatures = {
  admin: [
    'Live Employee, Worker & Staff Attendance Dashboard',
    'Automated Monthly Payroll & Custom Salary Schemas',
    'Late-Arrival, Half-Day & Overtime Deduction Rules',
    'Approve / Reject Leave & Missed Punch Requests',
    '1-Click PDF Salary Slip & Payment Receipt Generator',
    'Complete Staff Directory & Company Asset Tracking',
    'Real-Time Sync with Attendance Machine & Geofencing'
  ],
  employee: [
    'View Daily Punch-In / Punch-Out & Attendance History',
    'Transparent Monthly Salary Breakdown & Deductions',
    'Instant Download of Verified PDF Payment Receipts',
    'Apply for Leaves & Missed Punch Regularization',
    'Check Assigned Company Assets & Shift Schedules',
    'Instant Notifications for Salary Credits & Approvals',
    'Personal Profile & Monthly Working Hours Summary'
  ]
};

// --- WEBSITE & DIGITAL SERVICES DATA ---
const websiteFeatures = [
  'Modern, Mobile-Responsive School Website Design',
  'Dedicated Pages: Home, About, Academics, Admissions & Gallery',
  'Online Admission Inquiry Form & Notice Board',
  'Direct Integration with PaperBuddy ERP & Student Portal',
  'SEO-Ready Structure & Fast Cloud Hosting Setup',
  'SSL Security Certificate & WhatsApp Quick-Chat Button'
];

const socialMediaFeatures = [
  'Complete Management of Instagram, Facebook & YouTube Handles',
  'Regular Photo & Video Posting (Events, Activities & Achievements)',
  'Short-Form Reels Editing, Highlights & Campus Tours',
  'Festival, National Day & Admission Campaign Creatives',
  'Consistent School Branding, Captions & Hashtag Strategy',
  'Monthly Content Calendar & Parent Engagement Growth'
];

const techSupportFeatures = [
  'End-to-End IT & Digital Operations Support for Your School',
  'Staff Training for ERP, Mobile Apps & Attendance Hardware',
  'Website Updates, Notice Uploads & Gallery Maintenance',
  'Fast Remote & On-Call Troubleshooting for Any Tech Issue'
];

// --- MARKET VS PAPERBUDDY COMPARISON DATA ---
const hardwareComparison = [
  {
    feature: 'ERP & Mobile App Sync',
    market: 'Manual USB pen-drive export & Excel uploads',
    paperbuddy: '100% automatic real-time cloud sync with ERP & Apps'
  },
  {
    feature: 'Instant Parent Alerts',
    market: 'Not available or requires expensive SMS recharge packs',
    paperbuddy: 'Free instant push notifications to parents on entry/exit'
  },
  {
    feature: 'Staff Payroll & Late Marks',
    market: 'Manual attendance calculation every month in spreadsheets',
    paperbuddy: 'Auto-linked with Staff HR, leave & payroll calculation'
  },
  {
    feature: 'Setup & Wiring',
    market: 'Needs dedicated local PC, LAN cables & static IP',
    paperbuddy: 'Plug-and-play Wi-Fi enabled—works directly out of the box'
  },
  {
    feature: 'Students + Staff Support',
    market: 'Built mostly for offices; slow for large student queues',
    paperbuddy: 'Engineered for both high-speed student entry & staff tracking'
  },
  {
    feature: 'Hardware + Software Support',
    market: 'Third-party hardware vendor blames software & vice versa',
    paperbuddy: 'Single unified team for hardware, cards & ERP software'
  }
];

const Pricing = ({ isDarkMode }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const openWhatsApp = (text) => {
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank');
  };

  const handleGetStarted = (planName, price) => {
    openWhatsApp(
      `Hi PaperBuddy Team, I am interested in the ${planName} Annual Plan (₹${price}/year) for our institution. Please share more details.`
    );
  };

  const handleMachineInquiry = (machineName, price) => {
    openWhatsApp(
      `Hi PaperBuddy Team, I want to know more about the PaperBuddy ${machineName} (₹${price}) for our students and staff.`
    );
  };

  const handlePayrollSoftwareInquiry = () => {
    openWhatsApp(
      `Hi PaperBuddy Team, I am interested in the PaperBuddy Payroll Management Software (Admin + Employee App at ₹5,000/year) along with the Attendance Machine. Please share details.`
    );
  };

  const handleWebsiteInquiry = () => {
    openWhatsApp(
      `Hi PaperBuddy Team, I am interested in getting a School Website (₹4,999 + domain charges). Please share sample designs and details.`
    );
  };

  const handleSocialMediaInquiry = () => {
    openWhatsApp(
      `Hi PaperBuddy Team, I want to know more about your School Social Media Handling & Complete Technical Support services. Please share details.`
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen pt-32 pb-24 relative overflow-hidden"
    >
      {/* Dynamic Background Blurs (Matching HomePage) */}
      <div
        className={`absolute top-10 left-1/4 w-[500px] h-[500px] rounded-full blur-[130px] pointer-events-none transition-colors duration-1000 ${
          isDarkMode ? 'bg-blue-600/20' : 'bg-blue-300/35'
        }`}
      />
      <div
        className={`absolute bottom-20 right-1/4 w-[550px] h-[550px] rounded-full blur-[150px] pointer-events-none transition-colors duration-1000 ${
          isDarkMode ? 'bg-purple-600/20' : 'bg-purple-300/35'
        }`}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* ================= SOFTWARE PRICING HEADER ================= */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <motion.div
            variants={cardFadeUp}
            className={`inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-2xl text-sm font-bold shadow-sm border ${
              isDarkMode
                ? 'bg-white/5 border-white/10 text-blue-400'
                : 'bg-blue-50 border-blue-100 text-blue-600'
            }`}
          >
            <ShieldCheck size={16} />
            Simple, Transparent Annual Pricing
          </motion.div>

          <motion.h1
            variants={cardFadeUp}
            className={`text-4xl md:text-6xl font-black tracking-tight mb-6 ${
              isDarkMode ? 'text-white' : 'text-slate-900'
            }`}
          >
            Plans Built for Every{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600">
              Institution.
            </span>
          </motion.h1>

          <motion.p
            variants={cardFadeUp}
            className={`text-lg md:text-xl font-medium ${
              isDarkMode ? 'text-slate-300' : 'text-slate-600'
            }`}
          >
            Flat annual pricing with zero hidden charges. Start with the essentials and upgrade anytime as your institution grows.
          </motion.p>
        </motion.div>

        {/* ================= SOFTWARE PRICING CARDS GRID ================= */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="grid lg:grid-cols-3 gap-8 items-stretch mb-28"
        >
          {pricingPlans.map((plan) => (
            <motion.div
              key={plan.id}
              variants={cardFadeUp}
              whileHover={{ y: -10 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className={`relative rounded-[2rem] p-8 md:p-9 border flex flex-col transition-all duration-300 ${
                plan.popular
                  ? isDarkMode
                    ? 'bg-slate-800/90 border-blue-500 shadow-[0_20px_60px_rgba(37,99,235,0.25)] lg:scale-105 z-10'
                    : 'bg-white border-blue-500 shadow-[0_25px_60px_rgba(37,99,235,0.18)] lg:scale-105 z-10'
                  : isDarkMode
                  ? 'bg-slate-800/70 border-slate-700 shadow-xl'
                  : 'bg-white border-slate-200 shadow-[0_20px_50px_rgba(0,0,0,0.05)]'
              }`}
            >
              {/* Top Gradient Accent Bar */}
              <div
                className={`absolute top-0 left-8 right-8 h-1.5 rounded-b-full bg-gradient-to-r ${plan.gradient}`}
              />

              {/* Badge */}
              {plan.badge && (
                <div className="absolute -top-4 right-8">
                  <span
                    className={`px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider text-white bg-gradient-to-r ${plan.gradient} shadow-lg`}
                  >
                    {plan.badge}
                  </span>
                </div>
              )}

              {/* Plan Icon & Title */}
              <div className="flex items-center gap-4 mb-5 mt-2">
                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${plan.gradient} flex items-center justify-center text-white shadow-lg shrink-0`}
                >
                  {plan.icon}
                </div>
                <div>
                  <h2
                    className={`text-2xl font-black ${
                      isDarkMode ? 'text-white' : 'text-slate-900'
                    }`}
                  >
                    {plan.name}
                  </h2>
                  <p
                    className={`text-xs font-bold uppercase tracking-wider bg-clip-text text-transparent bg-gradient-to-r ${plan.gradient}`}
                  >
                    {plan.id === 'basic'
                      ? 'Starter Tier'
                      : plan.id === 'intermediate'
                      ? 'Growth Tier'
                      : 'Enterprise Tier'}
                  </p>
                </div>
              </div>

              <p
                className={`text-sm font-medium mb-6 leading-relaxed ${
                  isDarkMode ? 'text-slate-400' : 'text-slate-600'
                }`}
              >
                {plan.tagline}
              </p>

              {/* Price Display */}
              <div
                className={`p-5 rounded-2xl mb-8 border ${
                  isDarkMode
                    ? 'bg-slate-900/70 border-slate-700/80'
                    : 'bg-slate-50 border-slate-100'
                }`}
              >
                <div className="flex items-baseline gap-1.5">
                  <span
                    className={`text-4xl md:text-5xl font-black tracking-tight ${
                      isDarkMode ? 'text-white' : 'text-slate-900'
                    }`}
                  >
                    ₹{plan.price}
                  </span>
                  <span
                    className={`text-sm font-bold ${
                      isDarkMode ? 'text-slate-400' : 'text-slate-500'
                    }`}
                  >
                    / year
                  </span>
                </div>
                <p className="text-xs font-semibold text-blue-500 mt-1.5">
                  Billed annually (INR)
                </p>
              </div>

              {/* Features List */}
              <div className="flex-grow mb-8">
                <p
                  className={`text-xs font-extrabold uppercase tracking-wider mb-4 ${
                    isDarkMode ? 'text-slate-400' : 'text-slate-500'
                  }`}
                >
                  {plan.includesHeader}
                </p>
                <ul className="space-y-3.5">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div
                        className={`mt-0.5 p-1 rounded-full bg-gradient-to-br ${plan.gradient} text-white shrink-0`}
                      >
                        <Check size={12} strokeWidth={3} />
                      </div>
                      <span
                        className={`text-sm font-semibold leading-snug ${
                          isDarkMode ? 'text-slate-300' : 'text-slate-700'
                        }`}
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA Button */}
              <button
                onClick={() => handleGetStarted(plan.name, plan.price)}
                className={`w-full py-4 px-6 rounded-2xl font-bold text-base flex items-center justify-center gap-2 transition-all transform hover:-translate-y-1 ${
                  plan.popular
                    ? `bg-gradient-to-r ${plan.gradient} text-white shadow-[0_10px_25px_rgba(37,99,235,0.35)] hover:shadow-[0_15px_35px_rgba(37,99,235,0.45)]`
                    : isDarkMode
                    ? 'bg-slate-900 text-white hover:bg-blue-600 border border-slate-700 hover:border-blue-500'
                    : 'bg-slate-100 text-slate-900 hover:bg-blue-600 hover:text-white'
                }`}
              >
                Choose {plan.name} <ArrowRight size={18} />
              </button>
            </motion.div>
          ))}
        </motion.div>

        {/* ================= PAPERBUDDY ATTENDANCE MACHINE SECTION ================= */}
        <section className="mb-24">
          {/* Hardware Showcase Hero */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={`rounded-[3rem] p-8 md:p-14 border mb-16 relative overflow-hidden ${
              isDarkMode
                ? 'bg-gradient-to-br from-slate-900 via-slate-800/90 to-blue-950/60 border-slate-700'
                : 'bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/70 border-slate-200 shadow-xl'
            }`}
          >
            <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10">
              {/* Left Text */}
              <div>
                <div
                  className={`inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-2xl text-sm font-bold border ${
                    isDarkMode
                      ? 'bg-blue-500/10 border-blue-500/20 text-blue-400'
                      : 'bg-blue-100/70 border-blue-200 text-blue-700'
                  }`}
                >
                  <Cpu size={16} />
                  Smart Attendance Hardware
                </div>

                <h2
                  className={`text-3xl md:text-5xl font-black leading-tight mb-5 ${
                    isDarkMode ? 'text-white' : 'text-slate-900'
                  }`}
                >
                  PaperBuddy{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600">
                    Attendance Machine
                  </span>
                </h2>

                <p
                  className={`text-base md:text-lg font-medium leading-relaxed mb-8 ${
                    isDarkMode ? 'text-slate-300' : 'text-slate-600'
                  }`}
                >
                  Purpose-built smart attendance terminal for both <strong>Students & Staff</strong>. Directly connected to your PaperBuddy ERP—mark attendance in under a second and trigger instant notifications to parents and admins.
                </p>

                <div className="grid sm:grid-cols-3 gap-4">
                  {[
                    { icon: <Users size={18} />, label: 'Students & Staff' },
                    { icon: <Wifi size={18} />, label: 'Live Cloud Sync' },
                    { icon: <BellRing size={18} />, label: 'Instant Alerts' }
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      className={`flex items-center gap-2.5 px-4 py-3 rounded-2xl border font-bold text-sm ${
                        isDarkMode
                          ? 'bg-slate-900/70 border-slate-700 text-slate-200'
                          : 'bg-white border-slate-200 text-slate-800 shadow-sm'
                      }`}
                    >
                      <span className="text-blue-500">{item.icon}</span>
                      {item.label}
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Machine Image (Served from public/assets/) */}
              <div className="relative">
                <div
                  className={`relative rounded-[2.2rem] p-4 border flex items-center justify-center min-h-[320px] md:min-h-[360px] transition-all overflow-hidden shadow-xl ${
                    isDarkMode
                      ? 'bg-slate-900/80 border-slate-700'
                      : 'bg-white/90 border-blue-100'
                  }`}
                >
                  <img 
                    src="/assets/attendance_machine.png" 
                    alt="PaperBuddy Attendance Machine" 
                    className="w-full h-full max-h-[340px] object-contain rounded-[1.8rem]" 
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* 3 Machine Formats Grid */}
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h3
              className={`text-3xl md:text-4xl font-black mb-3 ${
                isDarkMode ? 'text-white' : 'text-slate-900'
              }`}
            >
              Choose Your Hardware Format
            </h3>
            <p className={`font-medium ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              Available in 3 smart variants tailored for schools, colleges, and coaching institutes.
            </p>
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="grid lg:grid-cols-3 gap-8 mb-8"
          >
            {attendanceMachines.map((machine) => (
              <motion.div
                key={machine.id}
                variants={cardFadeUp}
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                className={`relative rounded-[2rem] p-8 border flex flex-col transition-all duration-300 ${
                  isDarkMode
                    ? 'bg-slate-800/75 border-slate-700 shadow-xl'
                    : 'bg-white border-slate-200 shadow-[0_20px_50px_rgba(0,0,0,0.05)]'
                }`}
              >
                {/* Top Gradient Bar */}
                <div
                  className={`absolute top-0 left-8 right-8 h-1.5 rounded-b-full bg-gradient-to-r ${machine.gradient}`}
                />

                {/* Badge */}
                <div className="absolute -top-3.5 right-8">
                  <span
                    className={`px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider text-white bg-gradient-to-r ${machine.gradient} shadow-md`}
                  >
                    {machine.badge}
                  </span>
                </div>

                {/* Icon & Name */}
                <div className="flex items-center gap-4 mb-5 mt-2">
                  <div
                    className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${machine.gradient} flex items-center justify-center text-white shadow-lg shrink-0`}
                  >
                    {machine.icon}
                  </div>
                  <div>
                    <h4
                      className={`text-xl font-black ${
                        isDarkMode ? 'text-white' : 'text-slate-900'
                      }`}
                    >
                      {machine.name}
                    </h4>
                    <p
                      className={`text-xs font-bold uppercase tracking-wider bg-clip-text text-transparent bg-gradient-to-r ${machine.gradient}`}
                    >
                      {machine.subtitle}
                    </p>
                  </div>
                </div>

                {/* Price Box */}
                <div
                  className={`p-5 rounded-2xl mb-6 border ${
                    isDarkMode
                      ? 'bg-slate-900/70 border-slate-700/80'
                      : 'bg-slate-50 border-slate-100'
                  }`}
                >
                  <div className="flex items-baseline gap-1.5">
                    <span
                      className={`text-4xl font-black tracking-tight ${
                        isDarkMode ? 'text-white' : 'text-slate-900'
                      }`}
                    >
                      ₹{machine.price}
                    </span>
                    <span
                      className={`text-xs font-bold ${
                        isDarkMode ? 'text-slate-400' : 'text-slate-500'
                      }`}
                    >
                      / unit (one-time)
                    </span>
                  </div>
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-6 flex-grow">
                  {machine.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div
                        className={`mt-0.5 p-1 rounded-full bg-gradient-to-br ${machine.gradient} text-white shrink-0`}
                      >
                        <Check size={11} strokeWidth={3} />
                      </div>
                      <span
                        className={`text-sm font-semibold leading-snug ${
                          isDarkMode ? 'text-slate-300' : 'text-slate-700'
                        }`}
                      >
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Footnote */}
                <p
                  className={`text-xs font-semibold mb-6 px-3.5 py-2.5 rounded-xl border ${
                    isDarkMode
                      ? 'bg-slate-900/50 border-slate-700 text-slate-400'
                      : 'bg-blue-50/60 border-blue-100 text-slate-600'
                  }`}
                >
                  * {machine.note}
                </p>

                {/* CTA Button */}
                <button
                  onClick={() => handleMachineInquiry(machine.name, machine.price)}
                  className={`w-full py-3.5 px-6 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 text-white bg-gradient-to-r ${machine.gradient} shadow-lg hover:opacity-95 transition-all transform hover:-translate-y-1`}
                >
                  Order {machine.name} <ArrowRight size={16} />
                </button>
              </motion.div>
            ))}
          </motion.div>

          {/* RFID Cards Separate Cost Info Banner */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`rounded-2xl p-5 md:p-6 border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-20 ${
              isDarkMode
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200'
                : 'bg-emerald-50 border-emerald-200 text-emerald-900'
            }`}
          >
            <div className="flex items-start sm:items-center gap-4">
              <div className="p-3 rounded-xl bg-emerald-500 text-white shrink-0">
                <CreditCard size={22} />
              </div>
              <div>
                <h4 className="font-black text-base">
                  Smart RFID ID Cards Supplied by PaperBuddy
                </h4>
                <p className="text-sm font-medium opacity-85">
                  We also provide durable, custom-printed school RFID ID cards for students & staff. Card cost is billed separately based on your total quantity.
                </p>
              </div>
            </div>
            <button
              onClick={() => handleMachineInquiry('RFID ID Cards', 'Custom Quote')}
              className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shrink-0 transition-all"
            >
              Get Card Pricing
            </button>
          </motion.div>

          {/* ================= PAYROLL & WORKFORCE SOFTWARE (WITH MACHINE) ================= */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={`rounded-[2.8rem] p-8 md:p-12 border mb-20 relative overflow-hidden ${
              isDarkMode
                ? 'bg-gradient-to-br from-slate-900 via-indigo-950/40 to-slate-900 border-indigo-500/30 shadow-2xl'
                : 'bg-gradient-to-br from-indigo-50/70 via-white to-blue-50/70 border-indigo-200/80 shadow-xl'
            }`}
          >
            {/* Header Row with Price */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 mb-12">
              <div className="max-w-2xl">
                <div
                  className={`inline-flex items-center gap-2 px-4 py-1.5 mb-4 rounded-2xl text-xs font-black uppercase tracking-wider border ${
                    isDarkMode
                      ? 'bg-indigo-500/15 border-indigo-500/30 text-indigo-300'
                      : 'bg-indigo-100 border-indigo-200 text-indigo-700'
                  }`}
                >
                  <Briefcase size={15} />
                  Bundled Software Suite with Machine
                </div>
                <h3
                  className={`text-3xl md:text-4xl font-black mb-3 ${
                    isDarkMode ? 'text-white' : 'text-slate-900'
                  }`}
                >
                  Payroll & Workforce{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-600">
                    Management Software
                  </span>
                </h3>
                <p
                  className={`text-base font-medium leading-relaxed ${
                    isDarkMode ? 'text-slate-300' : 'text-slate-600'
                  }`}
                >
                  Manage attendance, shifts, deductions, and salaries for all your <strong>Employees, Workers & Staff</strong> effortlessly. Comes with <strong>2 Dedicated Mobile Apps</strong>—one for Admins and one for Employees.
                </p>
              </div>

              {/* Price Badge Box */}
              <div
                className={`p-6 rounded-3xl border text-center shrink-0 min-w-[240px] ${
                  isDarkMode
                    ? 'bg-slate-900/90 border-indigo-500/40 shadow-lg'
                    : 'bg-white border-indigo-200 shadow-lg'
                }`}
              >
                <p className="text-xs font-extrabold uppercase tracking-wider text-indigo-500 mb-1">
                  Complete 2-App Suite
                </p>
                <div className="flex items-baseline justify-center gap-1">
                  <span
                    className={`text-4xl md:text-5xl font-black tracking-tight ${
                      isDarkMode ? 'text-white' : 'text-slate-900'
                    }`}
                  >
                    ₹5,000
                  </span>
                  <span
                    className={`text-sm font-bold ${
                      isDarkMode ? 'text-slate-400' : 'text-slate-500'
                    }`}
                  >
                    / year
                  </span>
                </div>
                <p className="text-xs font-semibold opacity-70 mt-1 mb-4">
                  Admin App + Employee App Included
                </p>
                <button
                  onClick={handlePayrollSoftwareInquiry}
                  className="w-full py-3 px-5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:opacity-95 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md transition-all transform hover:-translate-y-0.5"
                >
                  Get Payroll Software <ArrowRight size={16} />
                </button>
              </div>
            </div>

            {/* 2 Apps Feature Comparison Cards */}
            <div className="grid md:grid-cols-2 gap-8">
              {/* Admin App Card */}
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                className={`rounded-[2rem] p-7 md:p-8 border flex flex-col ${
                  isDarkMode
                    ? 'bg-slate-800/80 border-slate-700'
                    : 'bg-white border-slate-200 shadow-md'
                }`}
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white shadow-lg shrink-0">
                    <Shield size={26} />
                  </div>
                  <div>
                    <span className="text-xs font-extrabold uppercase tracking-wider text-blue-500">
                      App 01 — For Owners & HR
                    </span>
                    <h4
                      className={`text-2xl font-black ${
                        isDarkMode ? 'text-white' : 'text-slate-900'
                      }`}
                    >
                      Admin App
                    </h4>
                  </div>
                </div>

                <ul className="space-y-3.5 flex-grow">
                  {payrollAppFeatures.admin.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className="mt-0.5 p-1 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-white shrink-0">
                        <Check size={11} strokeWidth={3} />
                      </div>
                      <span
                        className={`text-sm font-semibold leading-snug ${
                          isDarkMode ? 'text-slate-300' : 'text-slate-700'
                        }`}
                      >
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Employee App Card */}
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                className={`rounded-[2rem] p-7 md:p-8 border flex flex-col ${
                  isDarkMode
                    ? 'bg-slate-800/80 border-slate-700'
                    : 'bg-white border-slate-200 shadow-md'
                }`}
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white shadow-lg shrink-0">
                    <Smartphone size={26} />
                  </div>
                  <div>
                    <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-500">
                      App 02 — For Workers & Staff
                    </span>
                    <h4
                      className={`text-2xl font-black ${
                        isDarkMode ? 'text-white' : 'text-slate-900'
                      }`}
                    >
                      Employee App
                    </h4>
                  </div>
                </div>

                <ul className="space-y-3.5 flex-grow">
                  {payrollAppFeatures.employee.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className="mt-0.5 p-1 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 text-white shrink-0">
                        <Check size={11} strokeWidth={3} />
                      </div>
                      <span
                        className={`text-sm font-semibold leading-snug ${
                          isDarkMode ? 'text-slate-300' : 'text-slate-700'
                        }`}
                      >
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </motion.div>

          {/* ================= MARKET VS PAPERBUDDY COMPARISON ================= */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={`rounded-[2.5rem] p-6 md:p-12 border ${
              isDarkMode
                ? 'bg-slate-800/60 border-slate-700'
                : 'bg-white border-slate-200 shadow-xl'
            }`}
          >
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="inline-block px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider bg-blue-500/10 text-blue-500 mb-3">
                Why PaperBuddy Hardware?
              </span>
              <h3
                className={`text-3xl md:text-4xl font-black mb-3 ${
                  isDarkMode ? 'text-white' : 'text-slate-900'
                }`}
              >
                Market Machines vs.{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600">
                  PaperBuddy
                </span>
              </h3>
              <p className={`font-medium ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                See why schools are upgrading from outdated offline biometric boxes to PaperBuddy's connected attendance system.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[640px]">
                <thead>
                  <tr
                    className={`border-b ${
                      isDarkMode ? 'border-slate-700' : 'border-slate-200'
                    }`}
                  >
                    <th
                      className={`py-4 px-5 text-sm font-black uppercase tracking-wider ${
                        isDarkMode ? 'text-slate-400' : 'text-slate-500'
                      }`}
                    >
                      Feature
                    </th>
                    <th
                      className={`py-4 px-5 text-sm font-black uppercase tracking-wider ${
                        isDarkMode ? 'text-red-400' : 'text-red-600'
                      }`}
                    >
                      Ordinary Market Machines
                    </th>
                    <th
                      className={`py-4 px-5 text-sm font-black uppercase tracking-wider rounded-t-2xl ${
                        isDarkMode
                          ? 'bg-blue-600/15 text-blue-400'
                          : 'bg-blue-50 text-blue-700'
                      }`}
                    >
                      PaperBuddy Smart Machine
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-700/70">
                  {hardwareComparison.map((row, idx) => (
                    <tr
                      key={idx}
                      className={`transition-colors ${
                        isDarkMode ? 'hover:bg-slate-800/80' : 'hover:bg-slate-50/70'
                      }`}
                    >
                      <td
                        className={`py-4 px-5 font-extrabold text-sm ${
                          isDarkMode ? 'text-white' : 'text-slate-900'
                        }`}
                      >
                        {row.feature}
                      </td>
                      <td
                        className={`py-4 px-5 text-sm font-medium ${
                          isDarkMode ? 'text-slate-400' : 'text-slate-600'
                        }`}
                      >
                        <div className="flex items-start gap-2.5">
                          <X size={18} className="text-red-500 shrink-0 mt-0.5" />
                          <span>{row.market}</span>
                        </div>
                      </td>
                      <td
                        className={`py-4 px-5 text-sm font-bold ${
                          isDarkMode
                            ? 'bg-blue-600/10 text-slate-100'
                            : 'bg-blue-50/60 text-slate-900'
                        }`}
                      >
                        <div className="flex items-start gap-2.5">
                          <CheckCircle2
                            size={18}
                            className="text-emerald-500 shrink-0 mt-0.5"
                          />
                          <span>{row.paperbuddy}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </section>

        {/* ================= WEBSITE, SOCIAL MEDIA & COMPLETE TECH SUPPORT ================= */}
        <section className="mb-24">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div
              className={`inline-flex items-center gap-2 px-4 py-2 mb-5 rounded-2xl text-sm font-bold border ${
                isDarkMode
                  ? 'bg-purple-500/10 border-purple-500/20 text-purple-400'
                  : 'bg-purple-50 border-purple-100 text-purple-600'
              }`}
            >
              <Megaphone size={16} />
              Digital Growth & Complete Technical Partner
            </div>
            <h2
              className={`text-3xl md:text-5xl font-black tracking-tight mb-4 ${
                isDarkMode ? 'text-white' : 'text-slate-900'
              }`}
            >
              Website, Social Media &{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-600">
                Full Tech Support
              </span>
            </h2>
            <p className={`text-base md:text-lg font-medium ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              Beyond ERP & hardware, PaperBuddy acts as your school's complete digital team—building your official website, managing your social media presence, and handling all technical support.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 items-stretch">
            {/* Card 1: Official School Website */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className={`relative rounded-[2.5rem] p-8 md:p-10 border flex flex-col ${
                isDarkMode
                  ? 'bg-slate-800/80 border-slate-700 shadow-xl'
                  : 'bg-white border-slate-200 shadow-xl'
              }`}
            >
              <div className="absolute top-0 left-10 right-10 h-1.5 rounded-b-full bg-gradient-to-r from-cyan-400 to-blue-600" />

              <div className="flex items-center gap-4 mb-6 mt-2">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-white shadow-lg shrink-0">
                  <Globe size={30} />
                </div>
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-cyan-500">
                    Official Digital Identity
                  </span>
                  <h3 className={`text-2xl md:text-3xl font-black ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    School Website
                  </h3>
                </div>
              </div>

              <p className={`text-sm md:text-base font-medium mb-6 leading-relaxed ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                Give your school a modern, fast, and trustworthy online presence to attract new admissions and keep parents informed.
              </p>

              {/* Price Box */}
              <div
                className={`p-5 rounded-2xl mb-7 border ${
                  isDarkMode
                    ? 'bg-slate-900/70 border-slate-700'
                    : 'bg-blue-50/60 border-blue-100'
                }`}
              >
                <div className="flex flex-wrap items-baseline gap-2">
                  <span className={`text-4xl md:text-5xl font-black ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    ₹4,999
                  </span>
                  <span className="text-sm font-extrabold text-blue-500">
                    + Domain Charges
                  </span>
                </div>
                <p className={`text-xs font-semibold mt-1.5 ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                  * Included FREE with the Advanced Plan (only domain charge applicable).
                </p>
              </div>

              <ul className="space-y-3.5 mb-8 flex-grow">
                {websiteFeatures.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <div className="mt-0.5 p-1 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 text-white shrink-0">
                      <Check size={11} strokeWidth={3} />
                    </div>
                    <span className={`text-sm font-semibold leading-snug ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                      {feat}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                onClick={handleWebsiteInquiry}
                className="w-full py-4 px-6 rounded-2xl font-bold text-base flex items-center justify-center gap-2 text-white bg-gradient-to-r from-cyan-500 to-blue-600 shadow-lg hover:opacity-95 transition-all transform hover:-translate-y-1"
              >
                Get Your School Website <ArrowRight size={18} />
              </button>
            </motion.div>

            {/* Card 2: Social Media Handling + Complete Tech Support */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className={`relative rounded-[2.5rem] p-8 md:p-10 border flex flex-col ${
                isDarkMode
                  ? 'bg-slate-800/80 border-slate-700 shadow-xl'
                  : 'bg-white border-slate-200 shadow-xl'
              }`}
            >
              <div className="absolute top-0 left-10 right-10 h-1.5 rounded-b-full bg-gradient-to-r from-fuchsia-500 to-pink-600" />

              <div className="flex items-center gap-4 mb-6 mt-2">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-fuchsia-500 to-pink-600 flex items-center justify-center text-white shadow-lg shrink-0">
                  <Share2 size={30} />
                </div>
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-pink-500">
                    Branding & IT Partner
                  </span>
                  <h3 className={`text-2xl md:text-3xl font-black ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    Social Media & Tech Support
                  </h3>
                </div>
              </div>

              <p className={`text-sm md:text-base font-medium mb-6 leading-relaxed ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                We manage your school's complete social media presence—posting photos, videos, reels & creatives—along with dedicated end-to-end technical support.
              </p>

              {/* Social Media Features */}
              <div className="mb-6">
                <p className="text-xs font-extrabold uppercase tracking-wider text-pink-500 mb-3 flex items-center gap-2">
                  <Video size={14} /> Social Media Handling
                </p>
                <ul className="space-y-2.5">
                  {socialMediaFeatures.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className="mt-0.5 p-1 rounded-full bg-gradient-to-br from-fuchsia-500 to-pink-600 text-white shrink-0">
                        <Check size={11} strokeWidth={3} />
                      </div>
                      <span className={`text-sm font-semibold leading-snug ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Complete Tech Support Box */}
              <div
                className={`p-5 rounded-2xl mb-8 border flex-grow ${
                  isDarkMode
                    ? 'bg-slate-900/70 border-slate-700'
                    : 'bg-pink-50/50 border-pink-100'
                }`}
              >
                <p className="text-xs font-extrabold uppercase tracking-wider text-purple-500 mb-3 flex items-center gap-2">
                  <Headphones size={14} /> Complete School Technical Support
                </p>
                <ul className="space-y-2">
                  {techSupportFeatures.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 size={15} className="text-purple-500 shrink-0 mt-0.5" />
                      <span className={`text-xs md:text-sm font-semibold ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={handleSocialMediaInquiry}
                className="w-full py-4 px-6 rounded-2xl font-bold text-base flex items-center justify-center gap-2 text-white bg-gradient-to-r from-fuchsia-500 to-pink-600 shadow-lg hover:opacity-95 transition-all transform hover:-translate-y-1"
              >
                Book Social Media & Tech Support <ArrowRight size={18} />
              </button>
            </motion.div>
          </div>
        </section>

        {/* ================= BOTTOM CUSTOM INQUIRY BANNER ================= */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className={`rounded-[2.5rem] p-8 md:p-12 border flex flex-col lg:flex-row items-center justify-between gap-8 ${
            isDarkMode
              ? 'bg-gradient-to-r from-blue-900/40 via-slate-800/80 to-purple-900/40 border-slate-700'
              : 'bg-gradient-to-r from-blue-50 via-white to-indigo-50 border-blue-100 shadow-xl'
          }`}
        >
          <div className="flex items-start gap-5 max-w-2xl">
            <div className="p-4 rounded-2xl bg-blue-600 text-white shadow-lg shrink-0 hidden sm:flex">
              <Building2 size={32} />
            </div>
            <div>
              <h3
                className={`text-2xl md:text-3xl font-black mb-2 ${
                  isDarkMode ? 'text-white' : 'text-slate-900'
                }`}
              >
                Need a Custom Institutional Plan?
              </h3>
              <p
                className={`font-medium ${
                  isDarkMode ? 'text-slate-300' : 'text-slate-600'
                }`}
              >
                Large student strength, bulk attendance machines & RFID cards, or university-wide deployment? Talk to our team for tailored pricing.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 shrink-0">
            <a
              href={`tel:${CONTACT_PHONE.replace(/\s+/g, '')}`}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-7 py-4 rounded-2xl font-bold transition-all shadow-lg hover:-translate-y-1"
            >
              <Phone size={18} /> Call Sales
            </a>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className={`flex items-center gap-2 px-7 py-4 rounded-2xl font-bold transition-all border-2 hover:-translate-y-1 ${
                isDarkMode
                  ? 'border-slate-600 text-white hover:bg-slate-800'
                  : 'border-slate-200 bg-white text-slate-800 hover:border-blue-300'
              }`}
            >
              <Mail size={18} /> Email Us
            </a>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Pricing;