/**
 * ============================================================================
 * КОНФИГУРАЦИЯ БАРБЕРШОПА «NOMAD CUTS» (АЛМАТЫ)
 * ============================================================================
 * Все ключи и стартовые настройки вынесены в этот файл.
 * Уведомления работают исключительно через Telegram Bot API.
 */

export const CONFIG = {
  // Название и контакты заведения
  BRAND_NAME: 'NOMAD CUTS',
  SUB_BRAND: 'KAZAKH BLADE • ALMATY',
  CITY: 'Алматы',
  ADDRESS_RU: 'пр. Достык, 117/6, БЦ «Хан Тенгри»',
  ADDRESS_KZ: 'Достық даңғылы, 117/6, «Хан Тәңірі» БО',
  WORK_HOURS: '10:00 – 22:00',
  BOOKING_HOURS: {
    START: 10, // Первый слот: 10:00
    END: 21,   // Последний слот: 21:00
  },
  TIMEZONE: 'Asia/Almaty', // Строго время Алматы (UTC+5)

  // Глубина онлайн-записи по умолчанию (дней вперёд от текущей даты в Алматы)
  BOOKING_DAYS_AHEAD: 60,

  // Контакты барбершопа
  SHOP_PHONE_DISPLAY: '+7 (777) 012-34-56',
  SHOP_PHONE_RAW: '+77770123456',
  SHOP_TELEGRAM_URL: 'https://t.me/nomad_cuts_almaty',
  TWOGIS_URL: 'https://2gis.kz/almaty',
  INSTAGRAM_URL: 'https://instagram.com',

  /**
   * --------------------------------------------------------------------------
   * СТАРТОВЫЕ УЧЁТНЫЕ ДАННЫЕ АДМИНИСТРАТОРА (ВЛАДЕЛЬЦА)
   * --------------------------------------------------------------------------
   */
  DEFAULT_ADMIN: {
    id: 'owner',
    login: 'admin',
    password: 'admin123',
  },

  /**
   * --------------------------------------------------------------------------
   * 1. FIREBASE FIRESTORE (Синхронизация в реальном времени)
   * --------------------------------------------------------------------------
   */
  FIREBASE_CONFIG: {
    apiKey: 'AIzaSyDOlq0w9eyapVppb61aUj6D5YrTHYPIIo4',
    authDomain: 'nomad-cuts.firebaseapp.com',
    projectId: 'nomad-cuts',
    storageBucket: 'nomad-cuts.firebasestorage.app',
    messagingSenderId: '1003367172941',
    appId: '1:1003367172941:web:699f15e4d6b80fb4f7c504',
  },

  /**
   * --------------------------------------------------------------------------
   * 2. TELEGRAM BOT API (Уведомления о записях и отменах)
   * --------------------------------------------------------------------------
   * - BOT_TOKEN: токен от @BotFather
   * - DEFAULT_TG_CHAT_ID: общий чат барбершопа (если у барбера не задан личный tgChatId)
   * - ADMIN_TG_CHAT_ID: личный chat_id владельца для дублирования всех записей (опционально)
   */
  TELEGRAM: {
    BOT_TOKEN: '9063800228:AAGpCM_mvSOCr2xWarbj1N6KFL0sNAkJIOk',
    DEFAULT_TG_CHAT_ID: '826677371',
    ADMIN_TG_CHAT_ID: '',
  },

  /**
   * --------------------------------------------------------------------------
   * 3. СТАРТОВЫЕ БАРБЕРЫ (Коллекция `barbers`)
   * --------------------------------------------------------------------------
   */
  BARBERS: [
    {
      id: 'azamat',
      nameRu: 'Азамат',
      nameKz: 'Азамат',
      roleRu: 'Топ-барбер',
      roleKz: 'Топ-барбер',
      expYears: 7,
      specRu: 'Skin Fade, классика, моделирование бороды',
      specKz: 'Skin Fade, классика, сақал сәндеу',
      login: 'azamat',
      password: '123',
      tgChatId: '',
      commission: 55,
      isActive: true,
      photo: 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=640&q=80',
    },
    {
      id: 'timur',
      nameRu: 'Тимур',
      nameKz: 'Тимур',
      roleRu: 'Старший барбер',
      roleKz: 'Аға барбер',
      expYears: 5,
      specRu: 'Crop, удлинённые стрижки, королевское бритьё',
      specKz: 'Crop, ұзын шаш үлгілері, патшалық қырыну',
      login: 'timur',
      password: '123',
      tgChatId: '',
      commission: 50,
      isActive: true,
      photo: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=640&q=80',
    },
    {
      id: 'daniyar',
      nameRu: 'Данияр',
      nameKz: 'Данияр',
      roleRu: 'Барбер',
      roleKz: 'Барбер',
      expYears: 3,
      specRu: 'Текстурные стрижки, укладка, детские стрижки',
      specKz: 'Текстуралы шаш қию, сәндеу, балалар шаш қиюы',
      login: 'daniyar',
      password: '123',
      tgChatId: '',
      commission: 45,
      isActive: true,
      photo: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=640&q=80',
    },
  ],

  /**
   * --------------------------------------------------------------------------
   * 4. БАЗОВЫЕ УСЛУГИ (Используются для автоинициализации `barber_services`)
   * --------------------------------------------------------------------------
   */
  SERVICES: [
    {
      id: 'mens-cut',
      nameRu: 'Мужская стрижка',
      nameKz: 'Ерлер шаш қиюы',
      descRu: 'Консультация, мытьё головы, стрижка любой сложности и укладка премиальным стайлингом.',
      descKz: 'Кеңес беру, бас жуу, кез келген күрделіліктегі шаш қию және премиум стайлингпен сәндеу.',
      price: 6000,
      priceByBarber: { azamat: 7000, timur: 6000, daniyar: 5000 },
      durationMin: 60,
    },
    {
      id: 'cut-beard',
      nameRu: 'Стрижка + борода',
      nameKz: 'Шаш қию + сақал',
      descRu: 'Полный комплекс: авторская стрижка, чёткие контуры бороды, распаривание и уход.',
      descKz: 'Толық кешен: авторлық шаш қию, сақал контурын шығару, булау және күтім.',
      price: 9000,
      priceByBarber: { azamat: 10000, timur: 9000, daniyar: 8000 },
      durationMin: 60,
    },
    {
      id: 'royal-shave',
      nameRu: 'Королевское бритье',
      nameKz: 'Патшалық қырыну',
      descRu: 'Традиционное бритьё опасной бритвой с горячими полотенцами, маслами и охлаждающим бальзамом.',
      descKz: 'Ыстық сүлгілермен, майлармен және салқындатқыш бальзаммен дәстүрлі қырыну.',
      price: 5000,
      priceByBarber: { azamat: 5500, timur: 5000, daniyar: 4500 },
      durationMin: 60,
    },
    {
      id: 'kids-cut',
      nameRu: 'Детская стрижка',
      nameKz: 'Балалар шаш қиюы',
      descRu: 'Аккуратная и стильная стрижка для юных джентльменов от 5 до 12 лет без стресса.',
      descKz: '5 пен 12 жас аралығындағы жас мырзаларға арналған ұқыпты әрі сәнді шаш қию.',
      price: 4500,
      priceByBarber: { timur: 4500, daniyar: 4000 },
      durationMin: 60,
    },
    {
      id: 'styling-care',
      nameRu: 'Укладка и уход',
      nameKz: 'Сәндеу және күтім',
      descRu: 'Освежающее мытьё головы, массаж, тонизирующий уход и стойкая укладка перед важным событием.',
      descKz: 'Маңызды кездесу алдында бас жуу, массаж, сергітетін күтім және тұрақты сәндеу.',
      price: 3500,
      priceByBarber: { azamat: 4000, timur: 3500, daniyar: 3000 },
      durationMin: 60,
    },
  ],
};
