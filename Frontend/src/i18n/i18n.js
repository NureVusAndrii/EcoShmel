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

      common: {
        save: "Зберегти",
        cancel: "Скасувати",
        loading: "Завантаження...",
        actions: "Дії",
        search: "Пошук",
        edit: "Редагувати",
        delete: "Видалити",
        create: "Створити",
        import: "Імпорт",
        export: "Експорт",
        yes: "Так",
        no: "Ні",
        all: "Усі"
      },

      home: {
        logout: "Вийти з системи",
        welcome: "Вітаємо",
        success: "Ви успішно авторизовані в системі як адміністратор.",
        yourId: "Ваш ID",
        yourRole: "Ваша роль",
        tip: "Використовуйте бокове меню для керування датчиками та користувачами."
      },

      login: {
        title: "Система моніторингу та оповіщення",
        email: "Електронна пошта",
        password: "Пароль",
        submit: "Увійти в систему",
        loading: "Вхід...",
        error: "Помилка",
        adminOnly: "Тільки для авторизованого персоналу",
        noAccess: "У вас немає прав адміністратора для доступу до цієї системи.",
        forbidden: "Доступ заборонено: ви не є адміністратором.",
        serverError: "Помилка з’єднання з сервером"
      },

      users: {
        title: "Користувачі",
        add: "Додати користувача",
        edit: "Редагувати профіль",
        new: "Новий користувач",
        name: "Ім'я",
        email: "Email",
        password: "Пароль",
        roles: "Ролі",
        search: "Пошук за ім'ям або email...",
        allRoles: "Всі ролі",
        deleteConfirm: "Видалити користувача? Ця дія незворотна.",
        created: "Користувача створено",
        updated: "Дані користувача оновлено",
        deleted: "Користувача видалено",
        loadError: "Помилка завантаження",
        saveError: "Помилка збереження",
        deleteError: "Не вдалося видалити користувача"
      },

      sensors: {
        title: "Датчики",
        add: "Додати датчик",
        edit: "Редагувати датчик",
        uid: "UID",
        type: "Тип",
        municipality: "Муніципалітет",
        search: "Пошук за UID...",
        allTypes: "Усі типи",
        select: "Оберіть...",
        deleteConfirm: "Ви впевнені?",
        created: "Датчик додано",
        updated: "Датчик оновлено",
        deleted: "Видалено",
        loadError: "Помилка завантаження даних",
        saveError: "Помилка збереження",
        deleteError: "Помилка видалення"
      },

      readings: {
        title: "Дані системи",
        sensor: "Датчик",
        value: "Значення",
        unit: "Одиниця",
        timestamp: "Дата зчитування",
        allDevices: "Всі пристрої",
        newest: "Спочатку нові",
        oldest: "Спочатку старі",
        noData: "Записів не знайдено",
        pdfSuccess: "PDF експортовано",
        jsonSuccess: "JSON дані збережено",
        importSuccess: "Дані імпортовано",
        importError: "Невірний формат файлу",
        loadError: "Помилка завантаження записів",
        sensorError: "Помилка завантаження датчиків"
      },

      alerts: {
        title: "Моніторинг тривог",
        create: "Створити ручну тривогу",
        newAlert: "Нова ручна тривога",
        active: "Активна",
        resolved: "Завершена",
        resolve: "Завершити",
        announce: "ОГОЛОСИТИ ТРИВОГУ",
        message: "Повідомлення для пуш-сповіщення",
        municipality: "Муніципалітет",
        sensor: "Датчик",
        rule: "Порогове правило (опційно)",
        noRule: "Без прив'язки до правила",
        selectSensor: "Оберіть датчик...",
        selectRegion: "Оберіть регіон...",
        placeholder: "Опишіть небезпеку...",
        created: "Тривогу оголошено!",
        resolvedSuccess: "Тривогу завершено",
        resolveError: "Помилка завершення",
        loadError: "Помилка завантаження даних",
        createError: "Не вдалося створити тривогу",
        emptyMessage: "Введіть повідомлення"
      },

      welcome: "Вітаємо",
      admin_panel: "Панель адміністратора",
      status: "Статус системи",
      lang_name: "Українська",
      admin: "Адміністратор"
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

      common: {
        save: "Save",
        cancel: "Cancel",
        loading: "Loading...",
        actions: "Actions",
        search: "Search",
        edit: "Edit",
        delete: "Delete",
        create: "Create",
        import: "Import",
        export: "Export",
        yes: "Yes",
        no: "No",
        all: "All"
      },

      home: {
        logout: "Logout",
        welcome: "Welcome",
        success: "You are successfully authorized in the system as administrator.",
        yourId: "Your ID",
        yourRole: "Your Role",
        tip: "Use the sidebar menu to manage sensors and users."
      },

      login: {
        title: "Monitoring and alert system",
        email: "Email",
        password: "Password",
        submit: "Sign In",
        loading: "Signing in...",
        error: "Error",
        adminOnly: "Authorized personnel only",
        noAccess: "You do not have administrator access to this system.",
        forbidden: "Access denied: you are not an administrator.",
        serverError: "Server connection error"
      },

      users: {
        title: "Users",
        add: "Add user",
        edit: "Edit profile",
        new: "New user",
        name: "Name",
        email: "Email",
        password: "Password",
        roles: "Roles",
        search: "Search by name or email...",
        allRoles: "All roles",
        deleteConfirm: "Delete this user? This action cannot be undone.",
        created: "User created",
        updated: "User updated",
        deleted: "User deleted",
        loadError: "Loading error",
        saveError: "Save error",
        deleteError: "Failed to delete user"
      },

      sensors: {
        title: "Sensors",
        add: "Add sensor",
        edit: "Edit sensor",
        uid: "UID",
        type: "Type",
        municipality: "Municipality",
        search: "Search by UID...",
        allTypes: "All types",
        select: "Select...",
        deleteConfirm: "Are you sure?",
        created: "Sensor created",
        updated: "Sensor updated",
        deleted: "Deleted",
        loadError: "Failed to load data",
        saveError: "Save error",
        deleteError: "Delete error"
      },

      readings: {
        title: "System Data",
        sensor: "Sensor",
        value: "Value",
        unit: "Unit",
        timestamp: "Timestamp",
        allDevices: "All devices",
        newest: "Newest first",
        oldest: "Oldest first",
        noData: "No records found",
        pdfSuccess: "PDF exported",
        jsonSuccess: "JSON exported",
        importSuccess: "Data imported",
        importError: "Invalid file format",
        loadError: "Failed to load readings",
        sensorError: "Failed to load sensors"
      },

      alerts: {
        title: "Alert Monitoring",
        create: "Create manual alert",
        newAlert: "New manual alert",
        active: "Active",
        resolved: "Resolved",
        resolve: "Resolve",
        announce: "ANNOUNCE ALERT",
        message: "Push notification message",
        municipality: "Municipality",
        sensor: "Sensor",
        rule: "Threshold rule (optional)",
        noRule: "No linked rule",
        selectSensor: "Select sensor...",
        selectRegion: "Select region...",
        placeholder: "Describe the danger...",
        created: "Alert created!",
        resolvedSuccess: "Alert resolved",
        resolveError: "Resolve error",
        loadError: "Failed to load data",
        createError: "Failed to create alert",
        emptyMessage: "Enter a message"
      },

      welcome: "Welcome",
      admin_panel: "Admin Console",
      status: "System Status",
      lang_name: "English",
      admin: "Administrator"
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: localStorage.getItem('lang') || 'uk',
    fallbackLng: 'uk',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;