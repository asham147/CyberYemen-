import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  en: {
    translation: {
      appName: "CyberYemen",
      logoSec: "CTF🏹 ٱلُـ‘ـُسُـ‘ـُمُ🎭🏹",
      nav: {
        dashboard: "Dashboard",
        challenges: "Challenges",
        leaderboard: "Leaderboard",
        profile: "Profile"
      },
      hero: {
        title: "Enterprise Cybersecurity Training",
        subtitle: "A production-grade environment for ethical hacking and CTF competitions.",
        cta1: "Start Hacking",
        cta2: "View Leaderboard"
      },
      stats: {
        rank: "Global Rank",
        score: "Total Score",
        solved: "Challenges Solved"
      },
      challenges: {
        title: "Active Challenges",
        search: "Search challenges...",
        spawn: "Spawn Instance",
        terminate: "Terminate Instance",
        submit: "Submit Flag",
        flagPlaceholder: "cyberyemen{...}",
        difficulty: "Difficulty",
        points: "Points",
        solves: "Solves"
      },
      leaderboard: {
        title: "Global Rankings",
        rank: "Rank",
        hacker: "Hacker",
        score: "Score"
      }
    }
  },
  ar: {
    translation: {
      appName: "سايبر يمن",
      logoSec: "CTF🏹 ٱلُـ‘ـُسُـ‘ـُمُ🎭🏹",
      nav: {
        dashboard: "لوحة التحكم",
        challenges: "التحديات",
        leaderboard: "قائمة المتصدرين",
        profile: "الملف الشخصي"
      },
      hero: {
        title: "تدريب الأمن السيبراني للشركات",
        subtitle: "بيئة احترافية للتدريب على الاختراق الأخلاقي ومسابقات التقاط العلم.",
        cta1: "ابدأ الاختراق",
        cta2: "عرض المتصدرين"
      },
      stats: {
        rank: "التصنيف العالمي",
        score: "مجموع النقاط",
        solved: "التحديات المحلولة"
      },
      challenges: {
        title: "التحديات النشطة",
        search: "ابحث عن التحديات...",
        spawn: "بدء البيئة",
        terminate: "إنهاء البيئة",
        submit: "إرسال العلم",
        flagPlaceholder: "cyberyemen{...}",
        difficulty: "الصعوبة",
        points: "النقاط",
        solves: "الحلول"
      },
      leaderboard: {
        title: "التصنيفات العالمية",
        rank: "التصنيف",
        hacker: "الهاكر",
        score: "النقاط"
      }
    }
  }
};

i18n.use(initReactI18next).init({
  resources,
  lng: "ar", // default to Arabic
  fallbackLng: "en",
  interpolation: {
    escapeValue: false // react already safes from xss
  }
});

export default i18n;
