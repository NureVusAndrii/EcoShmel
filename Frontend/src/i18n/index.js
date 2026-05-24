// src/i18n.js
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  uk: {
    translation: {
      nav: {
        dashboard: "Панель керування",
        sensors: "Датчики",
        readings: "Показники",
        users: "Користувачі",
        alerts: "Тривоги",
        settings: "Налаштування",
        logout: "Вихід"
      },
      welcome: "Вітаємо",
      admin_panel: "Панель адміністратора",
      status: "Статус системи",
      lang_name: "Українська"
    }
  },
  en: {
    translation: {
      nav: {
        dashboard: "Dashboard",
        sensors: "Sensors",
        readings: "Readings",
        users: "Users",
        alerts: "Alerts",
        settings: "Settings",
        logout: "Logout"
      },
      welcome: "Welcome",
      admin_panel: "Admin Console",
      status: "System Status",
      lang_name: "English"
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: localStorage.getItem('lang') || 'uk',
    fallbackLng: 'uk',
    interpolation: { escapeValue: false }
  });

export default i18n;