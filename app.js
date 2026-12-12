import { CONFIG } from './config.js';

// ============================================================================
// I18N DICTIONARY (RU / KZ)
// ============================================================================
const I18N = {
  ru: {
    navServices: 'Услуги',
    navBarbers: 'Мастера',
    navBooking: 'Онлайн-запись',
    navReviews: 'Отзывы',
    navContacts: 'Контакты',
    navCta: 'Записаться',
    heroReviews: '2ГИС (450+ отзывов)',
    heroCity: 'Алматы • Достык',
    heroTitle: 'ТОЧНАЯ ГЕОМЕТРИЯ.<br />СТЕПНОЙ ХАРАКТЕР.',
    heroSubtitle:
      'Мужской барбершоп нового поколения в центре Алматы. Чёткие линии, королевское бритьё и живая запись без звонков и ожидания.',
    heroCta: 'Записаться онлайн',
    heroPriceBtn: 'Смотреть прайс',
    liveTag: 'LIVE • АЛМАТЫ',
    nearestSlotLabel: 'Ближайшее свободное окно',
    servicesEyebrow: 'ПРАЙС-ЛИСТ В ТЕНГЕ',
    servicesTitle: 'УСЛУГИ И СТОИМОСТЬ',
    servicesNote: 'Нажмите на любую услугу — она сразу выберется в форме записи.',
    barbersEyebrow: 'КОМАНДА МАСТЕРОВ',
    barbersTitle: 'ВАШИ БАРБЕРЫ',
    barbersNote: 'Статус каждого мастера обновляется в реальном времени по расписанию Алматы.',
    bookingEyebrow: 'REAL-TIME BOOKING',
    bookingTitle: 'ОНЛАЙН-ЗАПИСЬ',
    step1Title: 'Выберите мастера',
    step2Title: 'Выберите услугу',
    step3Title: 'Дата и время (Алматы, UTC+5)',
    step4Title: 'Ваши данные',
    sumBarber: 'Мастер',
    sumService: 'Услуга',
    sumDateTime: 'Дата и время',
    sumTotal: 'Итого',
    labelName: 'Ваше имя *',
    placeholderName: 'Например, Арман',
    labelPhone: 'Телефон (WhatsApp) *',
    hintPhone: 'Введите 11 цифр казахстанского номера',
    labelComment: 'Комментарий (необязательно)',
    placeholderComment: 'Пожелания по стрижке или напитку...',
    btnConfirm: 'Подтвердить запись',
    btnConfirmLoading: 'Оформляем запись...',
    successTitle: 'Вы успешно записаны!',
    successSubtitle: 'Слот закреплён за вами в реальном времени. Ждём вас в NOMAD CUTS.',
    btnWhatsappBarber: 'Подтвердить в WhatsApp барберу',
    btnAddCalendar: 'Добавить в календарь (.ics)',
    btnNewBooking: 'Создать ещё одну запись',
    trustEyebrow: 'ОПЛАТА И ДОВЕРИЕ В РК',
    trustTitle: 'ОТЗЫВЫ ИЗ 2ГИС И ОПЛАТА',
    btn2gisAll: 'Все 450+ отзывов в 2ГИС',
    footerDesc: 'Мужской барбершоп в Алматы. Строгая геометрия, премиальный уход и уважение к вашему времени.',
    labelAddress: 'Адрес:',
    labelHours: 'График работы:',
    labelCall: 'Телефон:',
    btnOpen2gis: 'Открыть маршрут в 2ГИС',
    btnWriteWa: 'Написать в WhatsApp',
    btnAdminEntry: 'Вход для мастеров',
    adminTitle: 'Панель мастера / Администратора',
    adminPinPrompt: 'Введите PIN-код для доступа к управлению записями (по умолчанию: 1234)',
    adminPinSubmit: 'Войти',
    adminFilterDate: 'Дата:',
    adminFilterBarber: 'Мастер:',
    adminBookingsHeading: 'Активные записи',
    adminManualSlotsHeading: 'Ручное управление слотами (закрыть / открыть)',
    selectServiceAction: 'Выбрать услугу',
    selectBarberAction: 'Выбрать мастера',
    minUnit: 'мин',
    expPrefix: 'Стаж',
    yearsUnit: 'лет',
    slotFree: 'Свободно',
    slotBusy: 'Занято',
    statusFreeNow: 'Свободен сейчас',
    statusNearestAt: 'Ближайшее окно:',
    statusNoSlotsToday: 'На сегодня мест нет',
    todayLabel: 'Сегодня',
    tomorrowLabel: 'Завтра',
    heroBusyAll: 'На сегодня все окна заняты • Запись на завтра открыта',
    errName: 'Введите ваше имя (минимум 2 символа)',
    errPhone: 'Введите полный номер из 11 цифр (+7 7XX XXX-XX-XX)',
    errSlotMissing: 'Выберите свободное время записи',
    errSlotTaken: 'Этот слот только что заняли! Выберите другое время.',
    errPin: 'Неверный PIN-код',
    adminNoBookings: 'На выбранную дату записей нет.',
    adminCancelBtn: 'Отменить бронь',
    adminAllBarbers: 'Все мастера',
    syncFirestore: 'Firebase Real-Time',
    syncDemo: 'Demo Real-Time (Local)',
  },
  kz: {
    navServices: 'Қызметтер',
    navBarbers: 'Шеберлер',
    navBooking: 'Онлайн жазылу',
    navReviews: 'Пікірлер',
    navContacts: 'Байланыс',
    navCta: 'Жазылу',
    heroReviews: '2ГИС (450+ пікір)',
    heroCity: 'Алматы • Достық',
    heroTitle: 'НАҚТЫ ГЕОМЕТРИЯ.<br />ДАЛА МІНЕЗІ.',
    heroSubtitle:
      'Алматы орталығындағы жаңа буын ерлер барбершопы. Нақты сызықтар, патшалық қырыну және қоңыраусыз тікелей жазылу.',
    heroCta: 'Онлайн жазылу',
    heroPriceBtn: 'Бағаларды көру',
    liveTag: 'LIVE • АЛМАТЫ',
    nearestSlotLabel: 'Ең жақын бос уақыт',
    servicesEyebrow: 'ТЕҢГЕДЕГІ БАҒАЛАР',
    servicesTitle: 'ҚЫЗМЕТТЕР ЖӘНЕ БАҒАСЫ',
    servicesNote: 'Кез келген қызметті басыңыз — ол жазылу формасында бірден таңдалады.',
    barbersEyebrow: 'ШЕБЕРЛЕР КОМАНДАСЫ',
    barbersTitle: 'СІЗДІҢ БАРБЕРЛЕРІҢІЗ',
    barbersNote: 'Әр шебердің мәртебесі Алматы уақыты бойынша нақты уақытта жаңартылады.',
    bookingEyebrow: 'REAL-TIME BOOKING',
    bookingTitle: 'ОНЛАЙН ЖАЗЫЛУ',
    step1Title: 'Шеберді таңдаңыз',
    step2Title: 'Қызметті таңдаңыз',
    step3Title: 'Күні мен уақыты (Алматы, UTC+5)',
    step4Title: 'Сіздің деректеріңіз',
    sumBarber: 'Шебер',
    sumService: 'Қызмет',
    sumDateTime: 'Күні мен уақыты',
    sumTotal: 'Барлығы',
    labelName: 'Атыңыз *',
    placeholderName: 'Мысалы, Арман',
    labelPhone: 'Телефон (WhatsApp) *',
    hintPhone: 'Қазақстандық нөмірдің 11 санын енгізіңіз',
    labelComment: 'Пікір (міндетті емес)',
    placeholderComment: 'Шаш үлгісі немесе сусын бойынша тілектер...',
    btnConfirm: 'Жазылуды растау',
    btnConfirmLoading: 'Жазылу рәсімделуде...',
    successTitle: 'Сіз сәтті жазылдыңыз!',
    successSubtitle: 'Уақыт нақты уақыт режимінде сізге бекітілді. NOMAD CUTS-та күтеміз.',
    btnWhatsappBarber: 'Барберге WhatsApp-та растау',
    btnAddCalendar: 'Күнтізбеге қосу (.ics)',
    btnNewBooking: 'Тағы бір жазылу жасау',
    trustEyebrow: 'ҚР ТӨЛЕМ ЖӘНЕ СЕНІМ',
    trustTitle: '2ГИС ПІКІРЛЕРІ ЖӘНЕ ТӨЛЕМ',
    btn2gisAll: '2ГИС-тегі 450+ пікір',
    footerDesc: 'Алматыдағы ерлер барбершопы. Қатаң геометрия, премиум күтім және уақытыңызға құрмет.',
    labelAddress: 'Мекенжай:',
    labelHours: 'Жұмыс уақыты:',
    labelCall: 'Телефон:',
    btnOpen2gis: '2ГИС-те бағытты ашу',
    btnWriteWa: 'WhatsApp-қа жазу',
    btnAdminEntry: 'Шеберлерге кіру',
    adminTitle: 'Шебер / Әкімші панелі',
    adminPinPrompt: 'Жазылуларды басқару үшін PIN-кодты енгізіңіз (әдепкі: 1234)',
    adminPinSubmit: 'Кіру',
    adminFilterDate: 'Күні:',
    adminFilterBarber: 'Шебер:',
    adminBookingsHeading: 'Белсенді жазылулар',
    adminManualSlotsHeading: 'Уақыттарды қолмен басқару (жабу / ашу)',
    selectServiceAction: 'Қызметті таңдау',
    selectBarberAction: 'Шеберді таңдау',
    minUnit: 'мин',
    expPrefix: 'Тәжірибе',
    yearsUnit: 'жыл',
    slotFree: 'Бос',
    slotBusy: 'Бос емес',
    statusFreeNow: 'Қазір бос',
    statusNearestAt: 'Жақын уақыт:',
    statusNoSlotsToday: 'Бүгінге орын жоқ',
    todayLabel: 'Бүгін',
    tomorrowLabel: 'Ертең',
    heroBusyAll: 'Бүгін барлық уақыт бос емес • Ертеңге жазылу ашық',
    errName: 'Атыңызды енгізіңіз (кемінде 2 әріп)',
    errPhone: '11 саннан тұратын толық нөмірді енгізіңіз (+7 7XX XXX-XX-XX)',
    errSlotMissing: 'Бос уақытты таңдаңыз',
    errSlotTaken: 'Бұл уақытты жаңа ғана алып қойды! Басқа уақытты таңдаңыз.',
    errPin: 'PIN-код қате',
    adminNoBookings: 'Таңдалған күнге жазылулар жоқ.',
    adminCancelBtn: 'Болдырмау',
    adminAllBarbers: 'Барлық шеберлер',
    syncFirestore: 'Firebase Real-Time',
    syncDemo: 'Demo Real-Time (Local)',
  },
};

// ============================================================================
// ALMATY TIMEZONE HELPERS (Asia/Almaty, UTC+5)
// ============================================================================
function getAlmatyNow() {
  const now = new Date();
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: CONFIG.TIMEZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).formatToParts(now);

  const map = {};
  for (const p of parts) {
    map[p.type] = p.value;
  }
  const hour = Number(map.hour === '24' ? '0' : map.hour);
  const minute = Number(map.minute);
  return {
    dateStr: `${map.year}-${map.month}-${map.day}`,
    hour,
    minute,
    timeDisplay: `${String(hour).padStart(2, '0')}:${map.minute}`,
  };
}

function getUpcomingDates(count = 9) {
  const { dateStr } = getAlmatyNow();
  const [y, m, d] = dateStr.split('-').map(Number);
  const baseUtc = Date.UTC(y, m - 1, d);
  const dates = [];

  for (let i = 0; i < count; i++) {
    const dt = new Date(baseUtc + i * 86400000);
    const iso = dt.toISOString().slice(0, 10);
    dates.push({
      iso,
      dayNum: dt.getUTCDate(),
      monthIdx: dt.getUTCMonth(),
      weekdayIdx: dt.getUTCDay(),
      offset: i,
    });
  }
  return dates;
}

function getAllSlots() {
  const slots = [];
  for (let h = CONFIG.BOOKING_HOURS.START; h <= CONFIG.BOOKING_HOURS.END; h++) {
    slots.push(`${String(h).padStart(2, '0')}:00`);
  }
  return slots;
}

// ============================================================================
// APPLICATION STATE
// ============================================================================
const state = {
  lang: 'ru',
  selectedBarberId: CONFIG.BARBERS[0].id,
  selectedServiceId: CONFIG.SERVICES[0].id,
  selectedDate: getAlmatyNow().dateStr,
  selectedTime: null,
  bookings: [],       // Array of { id, barberId, serviceId, date, time, clientName, clientPhone, comment, price, createdAt }
  blockedSlots: [],   // Array of { id: `${barberId}_${date}_${time}`, barberId, date, time }
  isSubmitting: false,
  lastCreatedBooking: null,
  adminUnlocked: false,
  mode: 'demo',       // 'firebase' | 'demo'
};

// ============================================================================
// REAL-TIME STORE (Firebase Firestore v10+ Modular SDK + Local Fallback)
// ============================================================================
const LOCAL_BOOKINGS_KEY = 'nomad_cuts_bookings_v1';
const LOCAL_BLOCKED_KEY = 'nomad_cuts_blocked_v1';
const bc = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel('nomad_cuts_sync') : null;

let fb = null; // Holds { db, doc, getDoc, setDoc, deleteDoc, collection, onSnapshot, runTransaction }

function hasFirebaseConfig() {
  const c = CONFIG.FIREBASE_CONFIG;
  return Boolean(c && c.apiKey && c.projectId && c.appId);
}

function seedInitialDemoBookings() {
  if (localStorage.getItem(LOCAL_BOOKINGS_KEY) !== null) return;
  const almaty = getAlmatyNow();
  // Seed 2 realistic future slots today if shop is still open so user sees "Занято" immediately
  const sample = [];
  const nextHour1 = Math.min(CONFIG.BOOKING_HOURS.END, Math.max(CONFIG.BOOKING_HOURS.START, almaty.hour + 1));
  const nextHour2 = Math.min(CONFIG.BOOKING_HOURS.END, Math.max(CONFIG.BOOKING_HOURS.START, almaty.hour + 2));
  const t1 = `${String(nextHour1).padStart(2, '0')}:00`;
  const t2 = `${String(nextHour2).padStart(2, '0')}:00`;

  sample.push({
    id: `azamat_${almaty.dateStr}_${t1}`,
    barberId: 'azamat',
    serviceId: 'cut-beard',
    date: almaty.dateStr,
    time: t1,
    clientName: 'Ерлан',
    clientPhone: '+7 (701) 555-12-34',
    comment: 'Демо-бронь',
    price: 9000,
    createdAt: Date.now(),
  });
  if (t2 !== t1) {
    sample.push({
      id: `timur_${almaty.dateStr}_${t2}`,
      barberId: 'timur',
      serviceId: 'mens-cut',
      date: almaty.dateStr,
      time: t2,
      clientName: 'Асылхан',
      clientPhone: '+7 (777) 888-99-00',
      comment: '',
      price: 6000,
      createdAt: Date.now(),
    });
  }
  localStorage.setItem(LOCAL_BOOKINGS_KEY, JSON.stringify(sample));
  localStorage.setItem(LOCAL_BLOCKED_KEY, JSON.stringify([]));
}

function loadLocalData() {
  try {
    state.bookings = JSON.parse(localStorage.getItem(LOCAL_BOOKINGS_KEY) || '[]');
    state.blockedSlots = JSON.parse(localStorage.getItem(LOCAL_BLOCKED_KEY) || '[]');
  } catch {
    state.bookings = [];
    state.blockedSlots = [];
  }
}

async function initDataLayer() {
  if (hasFirebaseConfig()) {
    try {
      const [{ initializeApp }, firestoreMod] = await Promise.all([
        import('https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js'),
        import('https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js'),
      ]);
      const app = initializeApp(CONFIG.FIREBASE_CONFIG);
      const db = firestoreMod.getFirestore(app);
      fb = { db, ...firestoreMod };
      state.mode = 'firebase';

      fb.onSnapshot(fb.collection(db, 'bookings'), (snap) => {
        state.bookings = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        onDataUpdated();
      });

      fb.onSnapshot(fb.collection(db, 'blockedSlots'), (snap) => {
        state.blockedSlots = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        onDataUpdated();
      });

      updateSyncBadge();
      return;
    } catch (err) {
      console.warn('Firebase init failed, falling back to local demo mode:', err);
    }
  }

  // Fallback Demo Real-Time Mode
  state.mode = 'demo';
  seedInitialDemoBookings();
  loadLocalData();

  if (bc) {
    bc.onmessage = (event) => {
      if (event.data === 'sync') {
        loadLocalData();
        onDataUpdated();
      }
    };
  }
  window.addEventListener('storage', (e) => {
    if (e.key === LOCAL_BOOKINGS_KEY || e.key === LOCAL_BLOCKED_KEY) {
      loadLocalData();
      onDataUpdated();
    }
  });

  updateSyncBadge();
  onDataUpdated();
}

function broadcastLocalSync() {
  if (bc) bc.postMessage('sync');
}

async function createBookingRecord(payload) {
  const slotKey = `${payload.barberId}_${payload.date}_${payload.time}`;

  if (state.mode === 'firebase' && fb) {
    const bookingRef = fb.doc(fb.db, 'bookings', slotKey);
    const blockedRef = fb.doc(fb.db, 'blockedSlots', slotKey);

    await fb.runTransaction(fb.db, async (tx) => {
      const [existingBooking, existingBlock] = await Promise.all([
        tx.get(bookingRef),
        tx.get(blockedRef),
      ]);
      if (existingBooking.exists() || existingBlock.exists()) {
        throw new Error('SLOT_TAKEN');
      }
      tx.set(bookingRef, { ...payload, id: slotKey, createdAt: Date.now() });
    });
    return { ...payload, id: slotKey };
  }

  // Demo mode double-booking guard
  loadLocalData();
  const isTaken =
    state.bookings.some((b) => b.id === slotKey) ||
    state.blockedSlots.some((s) => s.id === slotKey);

  if (isTaken) {
    throw new Error('SLOT_TAKEN');
  }

  const record = { ...payload, id: slotKey, createdAt: Date.now() };
  state.bookings.push(record);
  localStorage.setItem(LOCAL_BOOKINGS_KEY, JSON.stringify(state.bookings));
  broadcastLocalSync();
  onDataUpdated();
  return record;
}

async function deleteBookingRecord(bookingId) {
  if (state.mode === 'firebase' && fb) {
    await fb.deleteDoc(fb.doc(fb.db, 'bookings', bookingId));
    return;
  }
  loadLocalData();
  state.bookings = state.bookings.filter((b) => b.id !== bookingId);
  localStorage.setItem(LOCAL_BOOKINGS_KEY, JSON.stringify(state.bookings));
  broadcastLocalSync();
  onDataUpdated();
}

async function toggleBlockedSlotRecord(barberId, date, time) {
  const slotKey = `${barberId}_${date}_${time}`;
  const isBlocked = state.blockedSlots.some((s) => s.id === slotKey);

  if (state.mode === 'firebase' && fb) {
    const ref = fb.doc(fb.db, 'blockedSlots', slotKey);
    if (isBlocked) {
      await fb.deleteDoc(ref);
    } else {
      await fb.setDoc(ref, { id: slotKey, barberId, date, time });
    }
    return;
  }

  loadLocalData();
  if (isBlocked) {
    state.blockedSlots = state.blockedSlots.filter((s) => s.id !== slotKey);
  } else {
    state.blockedSlots.push({ id: slotKey, barberId, date, time });
  }
  localStorage.setItem(LOCAL_BLOCKED_KEY, JSON.stringify(state.blockedSlots));
  broadcastLocalSync();
  onDataUpdated();
}

// ============================================================================
// SLOT OCCUPANCY & LIVE STATUS LOGIC (ALMATY TIME)
// ============================================================================
function isSlotPastInAlmaty(dateStr, timeStr) {
  const almaty = getAlmatyNow();
  if (dateStr < almaty.dateStr) return true;
  if (dateStr > almaty.dateStr) return false;
  const slotHour = Number(timeStr.split(':')[0]);
  // If current Almaty time is 14:49, slots 10:00..14:00 are in the past; 15:00+ are open.
  return slotHour <= almaty.hour;
}

function isSlotUnavailable(barberId, dateStr, timeStr) {
  const key = `${barberId}_${dateStr}_${timeStr}`;
  if (isSlotPastInAlmaty(dateStr, timeStr)) return true;
  if (state.bookings.some((b) => b.id === key)) return true;
  if (state.blockedSlots.some((s) => s.id === key)) return true;
  return false;
}

function getBarberLiveStatus(barberId) {
  const almaty = getAlmatyNow();
  const slots = getAllSlots();
  const freeToday = slots.filter((t) => !isSlotUnavailable(barberId, almaty.dateStr, t));

  if (freeToday.length === 0) {
    return { isFreeNow: false, nearestTime: null };
  }

  const firstFree = freeToday[0];
  const firstFreeHour = Number(firstFree.split(':')[0]);
  // Free right now if the very next upcoming hour slot is open
  const isFreeNow = firstFreeHour === almaty.hour + 1 || almaty.hour < CONFIG.BOOKING_HOURS.START;
  return { isFreeNow, nearestTime: firstFree };
}

// ============================================================================
// NOTIFICATIONS (TELEGRAM + GREEN-API WHATSAPP)
// ============================================================================
async function sendNotifications(booking) {
  const barber = CONFIG.BARBERS.find((b) => b.id === booking.barberId);
  const service = CONFIG.SERVICES.find((s) => s.id === booking.serviceId);
  const cleanClientPhone = booking.clientPhone.replace(/\D/g, '');
  const formattedPrice = formatPrice(booking.price);

  const tgText = [
    '🔥 НОВАЯ ЗАПИСЬ В БАРБЕРШОП!',
    `💈 Мастер: ${barber ? barber.nameRu : booking.barberId}`,
    `✂️ Услуга: ${service ? service.nameRu : booking.serviceId} (${formattedPrice})`,
    `📅 Дата и время: ${booking.date} в ${booking.time}`,
    `👤 Клиент: ${booking.clientName}`,
    `📞 Телефон: ${booking.clientPhone}`,
    booking.comment ? `📝 Комментарий: ${booking.comment}` : null,
    `💬 Ссылка в WhatsApp клиента: https://wa.me/${cleanClientPhone}`,
  ]
    .filter(Boolean)
    .join('\n');

  const requests = [];

  // 1. Telegram Bot API
  const chatId = (barber && barber.tgChatId) || CONFIG.TELEGRAM.DEFAULT_CHAT_ID;
  if (CONFIG.TELEGRAM.BOT_TOKEN && chatId) {
    requests.push(
      fetch(`https://api.telegram.org/bot${CONFIG.TELEGRAM.BOT_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: chatId, text: tgText }),
      }).catch((e) => console.warn('Telegram notification error:', e))
    );
  }

  // 2. Green-API WhatsApp (Background message to barber)
  if (CONFIG.GREEN_API.ID_INSTANCE && CONFIG.GREEN_API.API_TOKEN_INSTANCE && barber?.whatsapp) {
    const url = `https://api.green-api.com/waInstance${CONFIG.GREEN_API.ID_INSTANCE}/sendMessage/${CONFIG.GREEN_API.API_TOKEN_INSTANCE}`;
    requests.push(
      fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chatId: `${barber.whatsapp}@c.us`,
          message: tgText,
        }),
      }).catch((e) => console.warn('Green-API WhatsApp error:', e))
    );
  }

  await Promise.allSettled(requests);
}

// ============================================================================
// ICS CALENDAR EXPORT
// ============================================================================
function downloadICS(booking) {
  const barber = CONFIG.BARBERS.find((b) => b.id === booking.barberId);
  const service = CONFIG.SERVICES.find((s) => s.id === booking.serviceId);
  const [y, m, d] = booking.date.split('-');
  const [hh, mm] = booking.time.split(':');
  const endHour = String(Number(hh) + 1).padStart(2, '0');

  const dtStart = `${y}${m}${d}T${hh}${mm}00`;
  const dtEnd = `${y}${m}${d}T${endHour}${mm}00`;

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//NOMAD CUTS//Almaty Booking//RU',
    'BEGIN:VEVENT',
    `UID:${booking.id}@nomadcuts.kz`,
    `DTSTART;TZID=Asia/Almaty:${dtStart}`,
    `DTEND;TZID=Asia/Almaty:${dtEnd}`,
    `SUMMARY:NOMAD CUTS — ${service?.nameRu || 'Стрижка'} (${barber?.nameRu || ''})`,
    `DESCRIPTION:Мастер: ${barber?.nameRu}. Стоимость: ${formatPrice(booking.price)}.`,
    `LOCATION:${CONFIG.ADDRESS_RU}, Алматы`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `nomad-cuts-${booking.date}-${hh}${mm}.ics`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

// ============================================================================
// FORMATTING & PHONE MASK
// ============================================================================
function formatPrice(num) {
  return `${Number(num).toLocaleString('ru-RU').replace(/\u00A0/g, ' ')} ₸`;
}

function t(key) {
  return I18N[state.lang][key] || I18N.ru[key] || key;
}

function formatDateLabel(dateObj) {
  if (dateObj.offset === 0) return t('todayLabel');
  if (dateObj.offset === 1) return t('tomorrowLabel');
  const weekdaysRu = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
  const weekdaysKz = ['Жс', 'Дс', 'Сс', 'Ср', 'Бс', 'Жм', 'Сб'];
  return state.lang === 'kz' ? weekdaysKz[dateObj.weekdayIdx] : weekdaysRu[dateObj.weekdayIdx];
}

function formatPhoneMask(rawValue) {
  let digits = rawValue.replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('8')) digits = '7' + digits.slice(1);
  if (!digits.startsWith('7')) digits = '7' + digits;
  digits = digits.slice(0, 11);

  let out = '+7';
  if (digits.length > 1) out += ' (' + digits.slice(1, 4);
  if (digits.length >= 4) out += ') ' + digits.slice(4, 7);
  if (digits.length >= 7) out += '-' + digits.slice(7, 9);
  if (digits.length >= 9) out += '-' + digits.slice(9, 11);
  return out;
}

// ============================================================================
// RENDERING
// ============================================================================
function applyTranslations() {
  document.documentElement.lang = state.lang === 'kz' ? 'kk' : 'ru';
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (key === 'heroTitle') {
      el.innerHTML = t(key);
    } else {
      el.textContent = t(key);
    }
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });
  const addrEl = document.getElementById('footerAddress');
  if (addrEl) {
    addrEl.textContent = state.lang === 'kz' ? CONFIG.ADDRESS_KZ : CONFIG.ADDRESS_RU;
  }
  updateSyncBadge();
}

function updateSyncBadge() {
  const el = document.getElementById('syncModeText');
  if (el) {
    el.textContent = state.mode === 'firebase' ? t('syncFirestore') : t('syncDemo');
  }
}

function renderHeroLiveStatus() {
  const almaty = getAlmatyNow();
  const clockEl = document.getElementById('almatyClock');
  if (clockEl) clockEl.textContent = `${almaty.timeDisplay} (UTC+5)`;

  let freeMastersCount = 0;
  let globalNearest = null;

  for (const barber of CONFIG.BARBERS) {
    const st = getBarberLiveStatus(barber.id);
    if (st.isFreeNow) freeMastersCount++;
    if (st.nearestTime && (!globalNearest || st.nearestTime < globalNearest)) {
      globalNearest = st.nearestTime;
    }
  }

  const heroLiveText = document.getElementById('heroLiveText');
  const heroNearestWindow = document.getElementById('heroNearestWindow');

  if (!globalNearest) {
    if (heroLiveText) heroLiveText.textContent = t('heroBusyAll');
    if (heroNearestWindow) heroNearestWindow.textContent = t('tomorrowLabel') + ' 10:00';
  } else {
    const msg =
      state.lang === 'kz'
        ? `Қазір ${freeMastersCount} шебер бос • Жақын уақыт: ${globalNearest}`
        : `Сейчас свободны ${freeMastersCount} мастера • Ближайшее окно в ${globalNearest}`;
    if (heroLiveText) heroLiveText.textContent = msg;
    if (heroNearestWindow) heroNearestWindow.textContent = `${t('todayLabel')}, ${globalNearest}`;
  }
}

function renderServicesSection() {
  const grid = document.getElementById('servicesGrid');
  if (!grid) return;

  grid.innerHTML = CONFIG.SERVICES.map((srv) => {
    const name = state.lang === 'kz' ? srv.nameKz : srv.nameRu;
    const desc = state.lang === 'kz' ? srv.descKz : srv.descRu;
    return `
      <button type="button" class="service-card glass-panel" data-pick-service="${srv.id}">
        <div class="service-top">
          <h3 class="service-name">${name}</h3>
          <span class="service-price">${formatPrice(srv.price)}</span>
        </div>
        <p class="service-desc">${desc}</p>
        <div class="service-footer">
          <span>${srv.durationMin} ${t('minUnit')}</span>
          <span class="service-select-link">
            ${t('selectServiceAction')}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
          </span>
        </div>
      </button>
    `;
  }).join('');
}

function renderBarbersSection() {
  const grid = document.getElementById('barbersGrid');
  if (!grid) return;

  grid.innerHTML = CONFIG.BARBERS.map((barber) => {
    const name = state.lang === 'kz' ? barber.nameKz : barber.nameRu;
    const role = state.lang === 'kz' ? barber.roleKz : barber.roleRu;
    const spec = state.lang === 'kz' ? barber.specKz : barber.specRu;
    const st = getBarberLiveStatus(barber.id);

    let statusText = t('statusNoSlotsToday');
    if (st.isFreeNow) {
      statusText = t('statusFreeNow');
    } else if (st.nearestTime) {
      statusText = `${t('statusNearestAt')} ${st.nearestTime}`;
    }

    return `
      <article class="barber-card glass-panel">
        <div class="barber-photo-wrap">
          <img src="${barber.photo}" alt="${name} — ${role}" loading="lazy" />
          <div class="barber-status-pill">
            <span class="status-dot ${st.isFreeNow ? 'free' : 'busy'}"></span>
            <span>${statusText}</span>
          </div>
        </div>
        <div class="barber-body">
          <div class="barber-head">
            <h3 class="barber-name">${name}</h3>
            <span class="barber-exp">${t('expPrefix')}: ${barber.expYears} ${t('yearsUnit')}</span>
          </div>
          <span class="barber-role">${role}</span>
          <p class="barber-spec">${spec}</p>
          <button type="button" class="btn btn-secondary btn-block" data-pick-barber="${barber.id}">
            ${t('selectBarberAction')}
          </button>
        </div>
      </article>
    `;
  }).join('');
}

function renderBookingStep1() {
  const container = document.getElementById('bookingBarbersList');
  if (!container) return;

  container.innerHTML = CONFIG.BARBERS.map((barber) => {
    const name = state.lang === 'kz' ? barber.nameKz : barber.nameRu;
    const role = state.lang === 'kz' ? barber.roleKz : barber.roleRu;
    const selected = state.selectedBarberId === barber.id ? 'selected' : '';
    return `
      <button type="button" class="select-barber-btn ${selected}" data-book-barber="${barber.id}">
        <img src="${barber.photo}" alt="${name}" />
        <div class="select-barber-info">
          <strong>${name}</strong>
          <span>${role}</span>
        </div>
      </button>
    `;
  }).join('');
}

function renderBookingStep2() {
  const container = document.getElementById('bookingServicesList');
  if (!container) return;

  container.innerHTML = CONFIG.SERVICES.map((srv) => {
    const name = state.lang === 'kz' ? srv.nameKz : srv.nameRu;
    const selected = state.selectedServiceId === srv.id ? 'selected' : '';
    return `
      <button type="button" class="select-service-btn ${selected}" data-book-service="${srv.id}">
        <div class="select-service-meta">
          <strong>${name}</strong>
          <small>${srv.durationMin} ${t('minUnit')}</small>
        </div>
        <span class="select-service-price">${formatPrice(srv.price)}</span>
      </button>
    `;
  }).join('');
}

function renderBookingStep3() {
  const datesEl = document.getElementById('bookingDatesList');
  const slotsEl = document.getElementById('bookingSlotsList');
  if (!datesEl || !slotsEl) return;

  const dates = getUpcomingDates(9);
  datesEl.innerHTML = dates
    .map((d) => {
      const selected = state.selectedDate === d.iso ? 'selected' : '';
      return `
        <button type="button" class="date-pill ${selected}" data-book-date="${d.iso}" role="option" aria-selected="${selected ? 'true' : 'false'}">
          <span>${formatDateLabel(d)}</span>
          <strong>${String(d.dayNum).padStart(2, '0')}.${String(d.monthIdx + 1).padStart(2, '0')}</strong>
        </button>
      `;
    })
    .join('');

  const allSlots = getAllSlots();
  // Deselect if selected slot became unavailable in real time
  if (state.selectedTime && isSlotUnavailable(state.selectedBarberId, state.selectedDate, state.selectedTime)) {
    state.selectedTime = null;
  }

  slotsEl.innerHTML = allSlots
    .map((time) => {
      const busy = isSlotUnavailable(state.selectedBarberId, state.selectedDate, time);
      const selected = !busy && state.selectedTime === time ? 'selected' : '';
      return `
        <button
          type="button"
          class="slot-btn ${busy ? 'is-busy' : ''} ${selected}"
          data-book-time="${time}"
          ${busy ? 'disabled' : ''}
          role="option"
          aria-selected="${selected ? 'true' : 'false'}"
        >
          <span class="slot-time">${time}</span>
          <span class="slot-badge">${busy ? t('slotBusy') : t('slotFree')}</span>
        </button>
      `;
    })
    .join('');
}

function renderBookingSummary() {
  const barber = CONFIG.BARBERS.find((b) => b.id === state.selectedBarberId);
  const service = CONFIG.SERVICES.find((s) => s.id === state.selectedServiceId);

  document.getElementById('sumBarberVal').textContent = barber
    ? state.lang === 'kz'
      ? barber.nameKz
      : barber.nameRu
    : '—';
  document.getElementById('sumServiceVal').textContent = service
    ? state.lang === 'kz'
      ? service.nameKz
      : service.nameRu
    : '—';
  document.getElementById('sumDateTimeVal').textContent = state.selectedTime
    ? `${state.selectedDate} • ${state.selectedTime}`
    : `${state.selectedDate} • —`;
  document.getElementById('sumPriceVal').textContent = service ? formatPrice(service.price) : '0 ₸';
}

function renderAdminPanel() {
  if (!state.adminUnlocked) return;
  const dateSelect = document.getElementById('adminDateFilter');
  const barberSelect = document.getElementById('adminBarberFilter');

  // Populate filters once if empty
  if (dateSelect.options.length === 0) {
    getUpcomingDates(9).forEach((d) => {
      const opt = document.createElement('option');
      opt.value = d.iso;
      opt.textContent = `${d.iso} (${formatDateLabel(d)})`;
      dateSelect.appendChild(opt);
    });
  }
  if (barberSelect.options.length === 0) {
    const allOpt = document.createElement('option');
    allOpt.value = 'all';
    allOpt.textContent = t('adminAllBarbers');
    barberSelect.appendChild(allOpt);
    CONFIG.BARBERS.forEach((b) => {
      const opt = document.createElement('option');
      opt.value = b.id;
      opt.textContent = state.lang === 'kz' ? b.nameKz : b.nameRu;
      barberSelect.appendChild(opt);
    });
  }

  const filterDate = dateSelect.value || getAlmatyNow().dateStr;
  const filterBarber = barberSelect.value || 'all';

  const listEl = document.getElementById('adminBookingsList');
  const filteredBookings = state.bookings
    .filter((b) => b.date === filterDate && (filterBarber === 'all' || b.barberId === filterBarber))
    .sort((a, b) => a.time.localeCompare(b.time));

  if (filteredBookings.length === 0) {
    listEl.innerHTML = `<p style="color: var(--text-muted); font-size: 0.88rem;">${t('adminNoBookings')}</p>`;
  } else {
    listEl.innerHTML = filteredBookings
      .map((b) => {
        const barber = CONFIG.BARBERS.find((x) => x.id === b.barberId);
        const srv = CONFIG.SERVICES.find((x) => x.id === b.serviceId);
        return `
          <div class="admin-booking-item">
            <div class="admin-booking-info">
              <strong>${b.time} — ${b.clientName} (${b.clientPhone})</strong>
              <span>${barber?.nameRu || b.barberId} • ${srv?.nameRu || b.serviceId} • ${formatPrice(b.price)}</span>
            </div>
            <button type="button" class="btn btn-ghost btn-sm" data-cancel-booking="${b.id}" style="color: var(--danger); border-color: rgba(239,68,68,0.35);">
              ${t('adminCancelBtn')}
            </button>
          </div>
        `;
      })
      .join('');
  }

  // Manual slot toggles (requires a specific barber; defaults to first if 'all')
  const targetBarber = filterBarber === 'all' ? CONFIG.BARBERS[0].id : filterBarber;
  const slotsGrid = document.getElementById('adminSlotsGrid');
  slotsGrid.innerHTML = getAllSlots()
    .map((time) => {
      const key = `${targetBarber}_${filterDate}_${time}`;
      const isBlocked = state.blockedSlots.some((s) => s.id === key);
      return `
        <button
          type="button"
          class="admin-slot-toggle ${isBlocked ? 'is-blocked' : ''}"
          data-admin-toggle-slot="${targetBarber}|${filterDate}|${time}"
        >
          ${time} ${isBlocked ? '✕' : ''}
        </button>
      `;
    })
    .join('');
}

function onDataUpdated() {
  renderHeroLiveStatus();
  renderBarbersSection();
  renderBookingStep1();
  renderBookingStep2();
  renderBookingStep3();
  renderBookingSummary();
  renderAdminPanel();
}

// ============================================================================
// EVENT HANDLERS & INTERACTIONS
// ============================================================================
function setupEventListeners() {
  // Language Switcher
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.lang = btn.dataset.lang;
      document.querySelectorAll('.lang-btn').forEach((b) => b.classList.toggle('active', b === btn));
      applyTranslations();
      renderServicesSection();
      onDataUpdated();
    });
  });

  // Mobile Menu
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  mobileMenuBtn?.addEventListener('click', () => {
    const isHidden = mobileDrawer.hasAttribute('hidden');
    if (isHidden) {
      mobileDrawer.removeAttribute('hidden');
      mobileMenuBtn.setAttribute('aria-expanded', 'true');
    } else {
      mobileDrawer.setAttribute('hidden', '');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    }
  });
  mobileDrawer?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileDrawer.setAttribute('hidden', '');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    });
  });

  // Delegated clicks for Services, Barbers, and Booking Steps
  document.addEventListener('click', (e) => {
    const servicePick = e.target.closest('[data-pick-service]');
    if (servicePick) {
      state.selectedServiceId = servicePick.dataset.pickService;
      renderBookingStep2();
      renderBookingSummary();
      document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    const barberPick = e.target.closest('[data-pick-barber]');
    if (barberPick) {
      state.selectedBarberId = barberPick.dataset.pickBarber;
      renderBookingStep1();
      renderBookingStep3();
      renderBookingSummary();
      document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    const bookBarber = e.target.closest('[data-book-barber]');
    if (bookBarber) {
      state.selectedBarberId = bookBarber.dataset.bookBarber;
      renderBookingStep1();
      renderBookingStep3();
      renderBookingSummary();
      return;
    }

    const bookService = e.target.closest('[data-book-service]');
    if (bookService) {
      state.selectedServiceId = bookService.dataset.bookService;
      renderBookingStep2();
      renderBookingSummary();
      return;
    }

    const bookDate = e.target.closest('[data-book-date]');
    if (bookDate) {
      state.selectedDate = bookDate.dataset.bookDate;
      state.selectedTime = null;
      renderBookingStep3();
      renderBookingSummary();
      return;
    }

    const bookTime = e.target.closest('[data-book-time]');
    if (bookTime && !bookTime.disabled) {
      state.selectedTime = bookTime.dataset.bookTime;
      document.getElementById('formGlobalError').hidden = true;
      renderBookingStep3();
      renderBookingSummary();
      return;
    }

    const cancelBookingBtn = e.target.closest('[data-cancel-booking]');
    if (cancelBookingBtn) {
      deleteBookingRecord(cancelBookingBtn.dataset.cancelBooking);
      return;
    }

    const toggleSlotBtn = e.target.closest('[data-admin-toggle-slot]');
    if (toggleSlotBtn) {
      const [barberId, date, time] = toggleSlotBtn.dataset.adminToggleSlot.split('|');
      toggleBlockedSlotRecord(barberId, date, time);
    }
  });

  // Phone Input Mask (+7 (7__) ___-__-__)
  const phoneInput = document.getElementById('clientPhone');
  phoneInput?.addEventListener('focus', (e) => {
    if (!e.target.value.trim()) {
      e.target.value = '+7 (';
    }
  });
  phoneInput?.addEventListener('blur', (e) => {
    if (e.target.value.trim() === '+7 (' || e.target.value.trim() === '+7') {
      e.target.value = '';
    }
  });
  phoneInput?.addEventListener('input', (e) => {
    const formatted = formatPhoneMask(e.target.value);
    e.target.value = formatted;
    document.getElementById('phoneError').textContent = '';
  });

  document.getElementById('clientName')?.addEventListener('input', () => {
    document.getElementById('nameError').textContent = '';
  });

  // Booking Form Submit (with double-submit & strict validation guards)
  const bookingForm = document.getElementById('bookingForm');
  const submitBtn = document.getElementById('submitBookingBtn');
  bookingForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (state.isSubmitting) return;

    const nameInput = document.getElementById('clientName');
    const commentInput = document.getElementById('clientComment');
    const nameErr = document.getElementById('nameError');
    const phoneErr = document.getElementById('phoneError');
    const globalErr = document.getElementById('formGlobalError');

    nameErr.textContent = '';
    phoneErr.textContent = '';
    globalErr.hidden = true;

    const clientName = nameInput.value.trim();
    const clientPhone = phoneInput.value.trim();
    const phoneDigits = clientPhone.replace(/\D/g, '');

    let valid = true;
    if (clientName.length < 2) {
      nameErr.textContent = t('errName');
      valid = false;
    }
    if (phoneDigits.length !== 11 || !phoneDigits.startsWith('7')) {
      phoneErr.textContent = t('errPhone');
      valid = false;
    }
    if (!state.selectedTime) {
      globalErr.textContent = t('errSlotMissing');
      globalErr.hidden = false;
      valid = false;
    }
    if (!valid) return;

    // Lock submit button immediately
    state.isSubmitting = true;
    submitBtn.disabled = true;
    submitBtn.querySelector('.btn-label').textContent = t('btnConfirmLoading');
    submitBtn.querySelector('.btn-spinner').hidden = false;

    const service = CONFIG.SERVICES.find((s) => s.id === state.selectedServiceId);
    const barber = CONFIG.BARBERS.find((b) => b.id === state.selectedBarberId);

    try {
      const created = await createBookingRecord({
        barberId: state.selectedBarberId,
        serviceId: state.selectedServiceId,
        date: state.selectedDate,
        time: state.selectedTime,
        clientName,
        clientPhone,
        comment: commentInput.value.trim(),
        price: service ? service.price : 0,
      });

      // Fire Telegram / Green-API notifications
      await sendNotifications(created);

      state.lastCreatedBooking = created;
      showSuccessScreen(created, barber, service);
      bookingForm.reset();
      state.selectedTime = null;
    } catch (err) {
      if (err.message === 'SLOT_TAKEN') {
        globalErr.textContent = t('errSlotTaken');
      } else {
        globalErr.textContent = err.message || 'Ошибка при создании записи';
      }
      globalErr.hidden = false;
      renderBookingStep3();
    } finally {
      state.isSubmitting = false;
      submitBtn.disabled = false;
      submitBtn.querySelector('.btn-label').textContent = t('btnConfirm');
      submitBtn.querySelector('.btn-spinner').hidden = true;
    }
  });

  // Success screen buttons
  document.getElementById('downloadIcsBtn')?.addEventListener('click', () => {
    if (state.lastCreatedBooking) downloadICS(state.lastCreatedBooking);
  });

  document.getElementById('newBookingBtn')?.addEventListener('click', () => {
    document.getElementById('bookingSuccessView').hidden = true;
    document.getElementById('bookingFormView').hidden = false;
    onDataUpdated();
  });

  // Hidden Admin Modal
  const adminModal = document.getElementById('adminModal');
  document.getElementById('openAdminBtn')?.addEventListener('click', () => {
    adminModal.hidden = false;
  });
  document.getElementById('closeAdminBtn')?.addEventListener('click', () => {
    adminModal.hidden = true;
  });
  adminModal?.addEventListener('click', (e) => {
    if (e.target === adminModal) adminModal.hidden = true;
  });

  document.getElementById('adminPinForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const pin = document.getElementById('adminPinInput').value.trim();
    const errEl = document.getElementById('adminPinError');
    if (pin === CONFIG.ADMIN_PIN) {
      errEl.textContent = '';
      state.adminUnlocked = true;
      document.getElementById('adminPinView').hidden = true;
      document.getElementById('adminDashboardView').hidden = false;
      renderAdminPanel();
    } else {
      errEl.textContent = t('errPin');
    }
  });

  document.getElementById('adminDateFilter')?.addEventListener('change', renderAdminPanel);
  document.getElementById('adminBarberFilter')?.addEventListener('change', renderAdminPanel);
}

function showSuccessScreen(booking, barber, service) {
  const formView = document.getElementById('bookingFormView');
  const successView = document.getElementById('bookingSuccessView');
  const detailsBox = document.getElementById('successDetailsBox');
  const waLink = document.getElementById('confirmWhatsappLink');

  const barberName = state.lang === 'kz' ? barber?.nameKz : barber?.nameRu;
  const serviceName = state.lang === 'kz' ? service?.nameKz : service?.nameRu;

  detailsBox.innerHTML = `
    <div class="summary-row"><span>${t('sumBarber')}</span><strong>${barberName || booking.barberId}</strong></div>
    <div class="summary-row"><span>${t('sumService')}</span><strong>${serviceName || booking.serviceId}</strong></div>
    <div class="summary-row"><span>${t('sumDateTime')}</span><strong>${booking.date} • ${booking.time}</strong></div>
    <div class="summary-row summary-total"><span>${t('sumTotal')}</span><strong>${formatPrice(booking.price)}</strong></div>
  `;

  const waMessage = encodeURIComponent(
    `Здравствуйте, ${barberName}! Записался онлайн в NOMAD CUTS:\nУслуга: ${serviceName} (${formatPrice(booking.price)})\nДата: ${booking.date} в ${booking.time}\nИмя: ${booking.clientName}\nТелефон: ${booking.clientPhone}`
  );
  const targetWa = barber?.whatsapp || CONFIG.SHOP_WHATSAPP;
  waLink.href = `https://wa.me/${targetWa}?text=${waMessage}`;

  formView.hidden = true;
  successView.hidden = false;
}

// ============================================================================
// BOOTSTRAP
// ============================================================================
applyTranslations();
renderServicesSection();
setupEventListeners();
initDataLayer();

// Refresh Almaty clock & live availability every 30 seconds
setInterval(() => {
  renderHeroLiveStatus();
  renderBarbersSection();
  renderBookingStep3();
}, 30000);
