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
    labelPhone: 'Телефон *',
    hintPhone: 'Введите 11 цифр казахстанского номера',
    labelTelegram: 'Telegram-ник (необязательно)',
    labelComment: 'Комментарий (необязательно)',
    placeholderComment: 'Пожелания по стрижке или напитку...',
    btnConfirm: 'Подтвердить запись',
    btnConfirmLoading: 'Оформляем запись...',
    successTitle: 'Вы успешно записаны!',
    successSubtitle: 'Слот закреплён за вами в реальном времени. Ждём вас в NOMAD CUTS.',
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
    btnWriteTg: 'Наш Telegram',
    btnAdminEntry: 'Вход для мастеров / Админ-панель',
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
    syncFirestore: 'Firebase Real-Time',
    syncDemo: 'Demo Real-Time (Local)',
    priceFromPrefix: 'от',
    months: ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'],
    weekdaysShort: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'],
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
    labelPhone: 'Телефон *',
    hintPhone: 'Қазақстандық нөмірдің 11 санын енгізіңіз',
    labelTelegram: 'Telegram-ник (міндетті емес)',
    labelComment: 'Пікір (міндетті емес)',
    placeholderComment: 'Шаш үлгісі немесе сусын бойынша тілектер...',
    btnConfirm: 'Жазылуды растау',
    btnConfirmLoading: 'Жазылу рәсімделуде...',
    successTitle: 'Сіз сәтті жазылдыңыз!',
    successSubtitle: 'Уақыт нақты уақыт режимінде сізге бекітілді. NOMAD CUTS-та күтеміз.',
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
    btnWriteTg: 'Біздің Telegram',
    btnAdminEntry: 'Шеберлерге кіру / Әкімші панелі',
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
    syncFirestore: 'Firebase Real-Time',
    syncDemo: 'Demo Real-Time (Local)',
    priceFromPrefix: '',
    months: ['Қаңтар', 'Ақпан', 'Наурыз', 'Сәуір', 'Мамыр', 'Маусым', 'Шілде', 'Тамыз', 'Қыркүйек', 'Қазан', 'Қараша', 'Желтоқсан'],
    weekdaysShort: ['Дс', 'Сс', 'Ср', 'Бс', 'Жм', 'Сб', 'Жс'],
  },
};

// ============================================================================
// ALMATY TIMEZONE & CALENDAR MATH (Asia/Almaty, UTC+5)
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
  for (const p of parts) map[p.type] = p.value;
  const hour = Number(map.hour === '24' ? '0' : map.hour);
  const minute = Number(map.minute);
  return {
    year: Number(map.year),
    month: Number(map.month), // 1..12
    day: Number(map.day),
    dateStr: `${map.year}-${map.month}-${map.day}`,
    hour,
    minute,
    timeDisplay: `${String(hour).padStart(2, '0')}:${map.minute}`,
  };
}

function addDaysIso(baseIso, days) {
  const [y, m, d] = baseIso.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + days));
  const yy = dt.getUTCFullYear();
  const mm = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(dt.getUTCDate()).padStart(2, '0');
  return `${yy}-${mm}-${dd}`;
}

function getBookingDateBounds() {
  const almaty = getAlmatyNow();
  const daysAhead = Number(state.settings?.bookingDaysAhead) || CONFIG.BOOKING_DAYS_AHEAD;
  return {
    minDate: almaty.dateStr,
    maxDate: addDaysIso(almaty.dateStr, daysAhead),
    daysAhead,
  };
}

function getAllSlots() {
  const slots = [];
  for (let h = CONFIG.BOOKING_HOURS.START; h <= CONFIG.BOOKING_HOURS.END; h++) {
    slots.push(`${String(h).padStart(2, '0')}:00`);
  }
  return slots;
}

// ============================================================================
// APPLICATION STATE & SESSION
// ============================================================================
const SESSION_KEY = 'nomad_cuts_session_v2';

function loadSession() {
  try {
    return JSON.parse(sessionStorage.getItem(SESSION_KEY) || 'null');
  } catch {
    return null;
  }
}

function saveSession(sess) {
  state.session = sess;
  if (sess) sessionStorage.setItem(SESSION_KEY, JSON.stringify(sess));
  else sessionStorage.removeItem(SESSION_KEY);
}

const initialAlmaty = getAlmatyNow();

const state = {
  lang: 'ru',
  selectedBarberId: CONFIG.BARBERS[0].id,
  selectedServiceId: CONFIG.SERVICES[0].id,
  selectedDate: initialAlmaty.dateStr,
  selectedTime: null,
  lastAlmatyDate: initialAlmaty.dateStr,
  calendarMonth: { year: initialAlmaty.year, month: initialAlmaty.month - 1 }, // 0-indexed
  settings: { id: 'system', bookingDaysAhead: CONFIG.BOOKING_DAYS_AHEAD },
  admins: [],
  barbers: [],
  barberServices: [],
  bookings: [],
  blockedSlots: [],
  isSubmitting: false,
  lastCreatedBooking: null,
  authRoleTab: 'admin',
  adminActiveTab: 'bookings',
  barberActiveTab: 'my-bookings',
  editingBarberId: null,
  editingServiceId: null,
  session: loadSession(),
  mode: 'demo',
};

// ============================================================================
// REAL-TIME DATA LAYER (Firestore + LocalStorage/BroadcastChannel Fallback)
// ============================================================================
const LS_KEYS = {
  admins: 'nomad_cuts_admins_v2',
  barbers: 'nomad_cuts_barbers_v2',
  barberServices: 'nomad_cuts_barber_services_v2',
  bookings: 'nomad_cuts_bookings_v2',
  blocked: 'nomad_cuts_blocked_v2',
  settings: 'nomad_cuts_settings_v2',
};

const bc = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel('nomad_cuts_sync_v2') : null;
let fb = null;

function hasFirebaseConfig() {
  const c = CONFIG.FIREBASE_CONFIG;
  return Boolean(c && c.apiKey && c.projectId && c.appId);
}

function buildStarterBarberServices() {
  const list = [];
  for (const srv of CONFIG.SERVICES) {
    for (const barber of CONFIG.BARBERS) {
      const price = srv.priceByBarber?.[barber.id] ?? srv.price;
      if (srv.priceByBarber && srv.priceByBarber[barber.id] === undefined) continue;
      list.push({
        id: `${barber.id}__${srv.id}`,
        barberId: barber.id,
        serviceId: srv.id,
        nameRu: srv.nameRu,
        nameKz: srv.nameKz,
        descRu: srv.descRu,
        descKz: srv.descKz,
        price,
        durationMin: srv.durationMin,
        isActive: true,
      });
    }
  }
  return list;
}

function buildStarterBookings() {
  const almaty = getAlmatyNow();
  const h1 = Math.min(CONFIG.BOOKING_HOURS.END, Math.max(CONFIG.BOOKING_HOURS.START, almaty.hour + 1));
  const t1 = `${String(h1).padStart(2, '0')}:00`;
  return [
    {
      id: `azamat_${almaty.dateStr}_${t1}`,
      barberId: 'azamat',
      serviceId: 'cut-beard',
      serviceName: 'Стрижка + борода',
      date: almaty.dateStr,
      time: t1,
      clientName: 'Ерлан',
      clientPhone: '+7 (701) 555-12-34',
      clientTelegram: '@erlan_ala',
      comment: 'Демо-бронь',
      price: 10000,
      status: 'pending',
      createdAt: Date.now(),
    },
  ];
}

function seedLocalIfEmpty() {
  if (!localStorage.getItem(LS_KEYS.admins)) {
    localStorage.setItem(LS_KEYS.admins, JSON.stringify([CONFIG.DEFAULT_ADMIN]));
  }
  if (!localStorage.getItem(LS_KEYS.barbers)) {
    localStorage.setItem(LS_KEYS.barbers, JSON.stringify(CONFIG.BARBERS));
  }
  if (!localStorage.getItem(LS_KEYS.barberServices)) {
    localStorage.setItem(LS_KEYS.barberServices, JSON.stringify(buildStarterBarberServices()));
  }
  if (!localStorage.getItem(LS_KEYS.bookings)) {
    localStorage.setItem(LS_KEYS.bookings, JSON.stringify(buildStarterBookings()));
  }
  if (!localStorage.getItem(LS_KEYS.blocked)) {
    localStorage.setItem(LS_KEYS.blocked, JSON.stringify([]));
  }
  if (!localStorage.getItem(LS_KEYS.settings)) {
    localStorage.setItem(LS_KEYS.settings, JSON.stringify({ id: 'system', bookingDaysAhead: CONFIG.BOOKING_DAYS_AHEAD }));
  }
}

function loadLocalData() {
  try {
    state.admins = JSON.parse(localStorage.getItem(LS_KEYS.admins) || '[]');
    state.barbers = JSON.parse(localStorage.getItem(LS_KEYS.barbers) || '[]');
    state.barberServices = JSON.parse(localStorage.getItem(LS_KEYS.barberServices) || '[]');
    state.bookings = JSON.parse(localStorage.getItem(LS_KEYS.bookings) || '[]');
    state.blockedSlots = JSON.parse(localStorage.getItem(LS_KEYS.blocked) || '[]');
    state.settings = JSON.parse(
      localStorage.getItem(LS_KEYS.settings) || JSON.stringify({ id: 'system', bookingDaysAhead: CONFIG.BOOKING_DAYS_AHEAD })
    );
  } catch {
    // ignore
  }
}

function saveLocalCollection(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
  if (bc) bc.postMessage('sync');
  onDataUpdated();
}

async function seedFirestoreIfEmpty() {
  const [adminSnap, barberSnap, srvSnap, settingsSnap] = await Promise.all([
    fb.getDocs(fb.collection(fb.db, 'admins')),
    fb.getDocs(fb.collection(fb.db, 'barbers')),
    fb.getDocs(fb.collection(fb.db, 'barber_services')),
    fb.getDocs(fb.collection(fb.db, 'settings')),
  ]);

  const batch = fb.writeBatch(fb.db);
  let hasWrites = false;

  if (adminSnap.empty) {
    batch.set(fb.doc(fb.db, 'admins', CONFIG.DEFAULT_ADMIN.id), CONFIG.DEFAULT_ADMIN);
    hasWrites = true;
  }
  if (barberSnap.empty) {
    for (const b of CONFIG.BARBERS) batch.set(fb.doc(fb.db, 'barbers', b.id), b);
    hasWrites = true;
  }
  if (srvSnap.empty) {
    for (const s of buildStarterBarberServices()) batch.set(fb.doc(fb.db, 'barber_services', s.id), s);
    hasWrites = true;
  }
  if (settingsSnap.empty) {
    batch.set(fb.doc(fb.db, 'settings', 'system'), { id: 'system', bookingDaysAhead: CONFIG.BOOKING_DAYS_AHEAD });
    hasWrites = true;
  }
  if (hasWrites) await batch.commit();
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

      await seedFirestoreIfEmpty();

      fb.onSnapshot(fb.collection(db, 'admins'), (snap) => {
        state.admins = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        onDataUpdated();
      });
      fb.onSnapshot(fb.collection(db, 'barbers'), (snap) => {
        state.barbers = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        onDataUpdated();
      });
      fb.onSnapshot(fb.collection(db, 'barber_services'), (snap) => {
        state.barberServices = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        onDataUpdated();
      });
      fb.onSnapshot(fb.collection(db, 'bookings'), (snap) => {
        state.bookings = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        onDataUpdated();
      });
      fb.onSnapshot(fb.collection(db, 'blockedSlots'), (snap) => {
        state.blockedSlots = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        onDataUpdated();
      });
      fb.onSnapshot(fb.collection(db, 'settings'), (snap) => {
        const sys = snap.docs.find((d) => d.id === 'system');
        if (sys) state.settings = { id: sys.id, ...sys.data() };
        onDataUpdated();
      });

      updateSyncBadge();
      return;
    } catch (err) {
      console.warn('Firebase init failed, falling back to local demo mode:', err);
    }
  }

  state.mode = 'demo';
  seedLocalIfEmpty();
  loadLocalData();

  if (bc) {
    bc.onmessage = (e) => {
      if (e.data === 'sync') {
        loadLocalData();
        onDataUpdated();
      }
    };
  }
  window.addEventListener('storage', (e) => {
    if (Object.values(LS_KEYS).includes(e.key)) {
      loadLocalData();
      onDataUpdated();
    }
  });

  updateSyncBadge();
  onDataUpdated();
}

// ============================================================================
// CRUD OPERATIONS
// ============================================================================
async function createBookingRecord(payload) {
  const slotKey = `${payload.barberId}_${payload.date}_${payload.time}`;

  if (state.mode === 'firebase' && fb) {
    const bookingRef = fb.doc(fb.db, 'bookings', slotKey);
    const blockedRef = fb.doc(fb.db, 'blockedSlots', slotKey);

    await fb.runTransaction(fb.db, async (tx) => {
      const [existingBooking, existingBlock] = await Promise.all([tx.get(bookingRef), tx.get(blockedRef)]);
      if ((existingBooking.exists() && existingBooking.data().status !== 'cancelled') || existingBlock.exists()) {
        throw new Error('SLOT_TAKEN');
      }
      tx.set(bookingRef, { ...payload, id: slotKey, status: 'pending', createdAt: Date.now() });
    });
    return { ...payload, id: slotKey, status: 'pending' };
  }

  loadLocalData();
  const isTaken =
    state.bookings.some((b) => b.id === slotKey && b.status !== 'cancelled') ||
    state.blockedSlots.some((s) => s.id === slotKey);
  if (isTaken) throw new Error('SLOT_TAKEN');

  const record = { ...payload, id: slotKey, status: 'pending', createdAt: Date.now() };
  state.bookings = state.bookings.filter((b) => b.id !== slotKey);
  state.bookings.push(record);
  saveLocalCollection(LS_KEYS.bookings, state.bookings);
  return record;
}

async function updateBookingStatus(bookingId, status) {
  const existing = state.bookings.find((b) => b.id === bookingId);
  if (state.mode === 'firebase' && fb) {
    await fb.setDoc(fb.doc(fb.db, 'bookings', bookingId), { status }, { merge: true });
  } else {
    loadLocalData();
    state.bookings = state.bookings.map((b) => (b.id === bookingId ? { ...b, status } : b));
    saveLocalCollection(LS_KEYS.bookings, state.bookings);
  }

  if (status === 'cancelled' && existing) {
    await sendTelegramCancellationNotification(existing);
  }
}

async function toggleBlockedSlotRecord(barberId, date, time) {
  const slotKey = `${barberId}_${date}_${time}`;
  const isBlocked = state.blockedSlots.some((s) => s.id === slotKey);

  if (state.mode === 'firebase' && fb) {
    const ref = fb.doc(fb.db, 'blockedSlots', slotKey);
    if (isBlocked) await fb.deleteDoc(ref);
    else await fb.setDoc(ref, { id: slotKey, barberId, date, time });
    return;
  }
  loadLocalData();
  if (isBlocked) state.blockedSlots = state.blockedSlots.filter((s) => s.id !== slotKey);
  else state.blockedSlots.push({ id: slotKey, barberId, date, time });
  saveLocalCollection(LS_KEYS.blocked, state.blockedSlots);
}

async function saveBarberRecord(barberObj) {
  if (state.mode === 'firebase' && fb) {
    await fb.setDoc(fb.doc(fb.db, 'barbers', barberObj.id), barberObj, { merge: true });
    return;
  }
  loadLocalData();
  const idx = state.barbers.findIndex((b) => b.id === barberObj.id);
  if (idx >= 0) state.barbers[idx] = { ...state.barbers[idx], ...barberObj };
  else state.barbers.push(barberObj);
  saveLocalCollection(LS_KEYS.barbers, state.barbers);
}

async function deleteBarberCascade(barberId) {
  if (state.mode === 'firebase' && fb) {
    const batch = fb.writeBatch(fb.db);
    batch.delete(fb.doc(fb.db, 'barbers', barberId));
    state.barberServices
      .filter((s) => s.barberId === barberId)
      .forEach((s) => batch.delete(fb.doc(fb.db, 'barber_services', s.id)));
    state.blockedSlots
      .filter((sl) => sl.barberId === barberId)
      .forEach((sl) => batch.delete(fb.doc(fb.db, 'blockedSlots', sl.id)));
    await batch.commit();
    return;
  }
  loadLocalData();
  state.barbers = state.barbers.filter((b) => b.id !== barberId);
  state.barberServices = state.barberServices.filter((s) => s.barberId !== barberId);
  state.blockedSlots = state.blockedSlots.filter((sl) => sl.barberId !== barberId);
  localStorage.setItem(LS_KEYS.barbers, JSON.stringify(state.barbers));
  localStorage.setItem(LS_KEYS.barberServices, JSON.stringify(state.barberServices));
  localStorage.setItem(LS_KEYS.blocked, JSON.stringify(state.blockedSlots));
  if (bc) bc.postMessage('sync');
  onDataUpdated();
}

async function saveServiceAssignments(serviceMeta, assignments) {
  if (state.mode === 'firebase' && fb) {
    const batch = fb.writeBatch(fb.db);
    for (const item of assignments) {
      const docId = `${item.barberId}__${serviceMeta.serviceId}`;
      const ref = fb.doc(fb.db, 'barber_services', docId);
      if (item.checked) {
        batch.set(ref, {
          id: docId,
          barberId: item.barberId,
          serviceId: serviceMeta.serviceId,
          nameRu: serviceMeta.nameRu,
          nameKz: serviceMeta.nameKz || serviceMeta.nameRu,
          descRu: serviceMeta.descRu || '',
          descKz: serviceMeta.descKz || serviceMeta.descRu || '',
          price: Number(item.price),
          durationMin: Number(serviceMeta.durationMin) || 60,
          isActive: true,
        });
      } else {
        batch.delete(ref);
      }
    }
    await batch.commit();
    return;
  }

  loadLocalData();
  for (const item of assignments) {
    const docId = `${item.barberId}__${serviceMeta.serviceId}`;
    state.barberServices = state.barberServices.filter((s) => s.id !== docId);
    if (item.checked) {
      state.barberServices.push({
        id: docId,
        barberId: item.barberId,
        serviceId: serviceMeta.serviceId,
        nameRu: serviceMeta.nameRu,
        nameKz: serviceMeta.nameKz || serviceMeta.nameRu,
        descRu: serviceMeta.descRu || '',
        descKz: serviceMeta.descKz || serviceMeta.descRu || '',
        price: Number(item.price),
        durationMin: Number(serviceMeta.durationMin) || 60,
        isActive: true,
      });
    }
  }
  saveLocalCollection(LS_KEYS.barberServices, state.barberServices);
}

async function saveSingleBarberService(srvObj) {
  if (state.mode === 'firebase' && fb) {
    await fb.setDoc(fb.doc(fb.db, 'barber_services', srvObj.id), srvObj, { merge: true });
    return;
  }
  loadLocalData();
  const idx = state.barberServices.findIndex((s) => s.id === srvObj.id);
  if (idx >= 0) state.barberServices[idx] = { ...state.barberServices[idx], ...srvObj };
  else state.barberServices.push(srvObj);
  saveLocalCollection(LS_KEYS.barberServices, state.barberServices);
}

async function saveAdminCredentials(login, password) {
  const adminDoc = { id: 'owner', login, password };
  if (state.mode === 'firebase' && fb) {
    await fb.setDoc(fb.doc(fb.db, 'admins', 'owner'), adminDoc);
    return;
  }
  localStorage.setItem(LS_KEYS.admins, JSON.stringify([adminDoc]));
  loadLocalData();
  if (bc) bc.postMessage('sync');
  onDataUpdated();
}

async function saveSystemSettings(bookingDaysAhead) {
  const docObj = { id: 'system', bookingDaysAhead: Number(bookingDaysAhead) || 60 };
  if (state.mode === 'firebase' && fb) {
    await fb.setDoc(fb.doc(fb.db, 'settings', 'system'), docObj, { merge: true });
    return;
  }
  localStorage.setItem(LS_KEYS.settings, JSON.stringify(docObj));
  loadLocalData();
  if (bc) bc.postMessage('sync');
  onDataUpdated();
}

// ============================================================================
// DOMAIN HELPERS
// ============================================================================
function getActiveBarbers() {
  return state.barbers.filter((b) => b.isActive !== false);
}

function getBarberServices(barberId, includeInactive = false) {
  return state.barberServices.filter(
    (s) => s.barberId === barberId && (includeInactive || s.isActive !== false)
  );
}

function getAggregatedPublicServices() {
  const activeBarberIds = new Set(getActiveBarbers().map((b) => b.id));
  const map = new Map();

  for (const s of state.barberServices) {
    if (s.isActive === false || !activeBarberIds.has(s.barberId)) continue;
    const key = s.serviceId;
    if (!map.has(key)) {
      map.set(key, {
        serviceId: key,
        nameRu: s.nameRu,
        nameKz: s.nameKz || s.nameRu,
        descRu: s.descRu || '',
        descKz: s.descKz || '',
        durationMin: s.durationMin || 60,
        minPrice: s.price,
        maxPrice: s.price,
      });
    } else {
      const entry = map.get(key);
      if (s.price < entry.minPrice) entry.minPrice = s.price;
      if (s.price > entry.maxPrice) entry.maxPrice = s.price;
    }
  }
  return Array.from(map.values());
}

function isSlotPastInAlmaty(dateStr, timeStr) {
  const almaty = getAlmatyNow();
  if (dateStr < almaty.dateStr) return true;
  if (dateStr > almaty.dateStr) return false;
  return Number(timeStr.split(':')[0]) <= almaty.hour;
}

function isSlotUnavailable(barberId, dateStr, timeStr) {
  const key = `${barberId}_${dateStr}_${timeStr}`;
  if (isSlotPastInAlmaty(dateStr, timeStr)) return true;
  if (state.bookings.some((b) => b.id === key && b.status !== 'cancelled')) return true;
  if (state.blockedSlots.some((s) => s.id === key)) return true;
  return false;
}

function dayHasFreeSlots(barberId, dateStr) {
  return getAllSlots().some((t) => !isSlotUnavailable(barberId, dateStr, t));
}

function getBarberLiveStatus(barberId) {
  const almaty = getAlmatyNow();
  const freeToday = getAllSlots().filter((t) => !isSlotUnavailable(barberId, almaty.dateStr, t));
  if (freeToday.length === 0) return { isFreeNow: false, nearestTime: null };
  const firstFree = freeToday[0];
  const isFreeNow = Number(firstFree.split(':')[0]) === almaty.hour + 1 || almaty.hour < CONFIG.BOOKING_HOURS.START;
  return { isFreeNow, nearestTime: firstFree };
}

// ============================================================================
// TELEGRAM-ONLY NOTIFICATIONS & ICS
// ============================================================================
async function postTelegramMessage(chatIds, text) {
  if (!CONFIG.TELEGRAM.BOT_TOKEN) return;
  const uniqueIds = [...new Set(chatIds.filter(Boolean))];
  if (uniqueIds.length === 0) return;

  await Promise.allSettled(
    uniqueIds.map((chatId) =>
      fetch(`https://api.telegram.org/bot${CONFIG.TELEGRAM.BOT_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: chatId, text }),
      }).catch((e) => console.warn('Telegram notification error:', e))
    )
  );
}

async function sendTelegramBookingNotification(booking) {
  const barber = state.barbers.find((b) => b.id === booking.barberId);
  const formattedPrice = formatPrice(booking.price);
  const tgText = [
    '🔥 НОВАЯ ЗАПИСЬ В БАРБЕРШОП!',
    `💈 Мастер: ${barber ? barber.nameRu : booking.barberId}`,
    `✂️ Услуга: ${booking.serviceName} (${formattedPrice})`,
    `📅 Дата и время: ${booking.date} в ${booking.time}`,
    `👤 Клиент: ${booking.clientName}`,
    `📞 Телефон: ${booking.clientPhone}`,
    booking.clientTelegram ? `✈️ Telegram клиента: ${booking.clientTelegram}` : null,
    booking.comment ? `📝 Комментарий: ${booking.comment}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const masterChatId = barber?.tgChatId || CONFIG.TELEGRAM.DEFAULT_TG_CHAT_ID;
  await postTelegramMessage([masterChatId, CONFIG.TELEGRAM.ADMIN_TG_CHAT_ID], tgText);
}

async function sendTelegramCancellationNotification(booking) {
  const barber = state.barbers.find((b) => b.id === booking.barberId);
  const masterChatId = barber?.tgChatId || CONFIG.TELEGRAM.DEFAULT_TG_CHAT_ID;
  const tgText = [
    '♻️ СЛОТ ОСВОБОДИЛСЯ (ОТМЕНА ЗАПИСИ)',
    `💈 Мастер: ${barber ? barber.nameRu : booking.barberId}`,
    `📅 Дата и время: ${booking.date} в ${booking.time}`,
    `👤 Клиент: ${booking.clientName} (${booking.clientPhone})`,
  ].join('\n');

  await postTelegramMessage([masterChatId], tgText);
}

function downloadICS(booking) {
  const barber = state.barbers.find((b) => b.id === booking.barberId);
  const [y, m, d] = booking.date.split('-');
  const [hh, mm] = booking.time.split(':');
  const endHour = String(Number(hh) + 1).padStart(2, '0');
  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//NOMAD CUTS//Almaty Booking//RU',
    'BEGIN:VEVENT',
    `UID:${booking.id}@nomadcuts.kz`,
    `DTSTART;TZID=Asia/Almaty:${y}${m}${d}T${hh}${mm}00`,
    `DTEND;TZID=Asia/Almaty:${y}${m}${d}T${endHour}${mm}00`,
    `SUMMARY:NOMAD CUTS — ${booking.serviceName} (${barber?.nameRu || ''})`,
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
// FORMATTING
// ============================================================================
function formatPrice(num) {
  return `${Number(num).toLocaleString('ru-RU').replace(/\u00A0/g, ' ')} ₸`;
}

function t(key) {
  return I18N[state.lang][key] || I18N.ru[key] || key;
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
// PUBLIC RENDERING
// ============================================================================
function applyTranslations() {
  document.documentElement.lang = state.lang === 'kz' ? 'kk' : 'ru';
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (key === 'heroTitle') el.innerHTML = t(key);
    else el.textContent = t(key);
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });
  const addrEl = document.getElementById('footerAddress');
  if (addrEl) addrEl.textContent = state.lang === 'kz' ? CONFIG.ADDRESS_KZ : CONFIG.ADDRESS_RU;
  updateSyncBadge();
}

function updateSyncBadge() {
  const el = document.getElementById('syncModeText');
  if (el) el.textContent = state.mode === 'firebase' ? t('syncFirestore') : t('syncDemo');
}

function renderHeroLiveStatus() {
  const almaty = getAlmatyNow();
  const clockEl = document.getElementById('almatyClock');
  if (clockEl) clockEl.textContent = `${almaty.timeDisplay} (UTC+5)`;

  let freeCount = 0;
  let globalNearest = null;
  for (const barber of getActiveBarbers()) {
    const st = getBarberLiveStatus(barber.id);
    if (st.isFreeNow) freeCount++;
    if (st.nearestTime && (!globalNearest || st.nearestTime < globalNearest)) globalNearest = st.nearestTime;
  }

  const heroLiveText = document.getElementById('heroLiveText');
  const heroNearest = document.getElementById('heroNearestWindow');
  if (!globalNearest) {
    if (heroLiveText) heroLiveText.textContent = t('heroBusyAll');
    if (heroNearest) heroNearest.textContent = t('tomorrowLabel') + ' 10:00';
  } else {
    const msg =
      state.lang === 'kz'
        ? `Қазір ${freeCount} шебер бос • Жақын уақыт: ${globalNearest}`
        : `Сейчас свободны ${freeCount} мастера • Ближайшее окно в ${globalNearest}`;
    if (heroLiveText) heroLiveText.textContent = msg;
    if (heroNearest) heroNearest.textContent = `${t('todayLabel')}, ${globalNearest}`;
  }
}

function renderServicesSection() {
  const grid = document.getElementById('servicesGrid');
  if (!grid) return;

  grid.innerHTML = getAggregatedPublicServices()
    .map((srv) => {
      const name = state.lang === 'kz' ? srv.nameKz : srv.nameRu;
      const desc = state.lang === 'kz' ? srv.descKz : srv.descRu;
      const priceStr =
        srv.minPrice === srv.maxPrice
          ? formatPrice(srv.minPrice)
          : `${t('priceFromPrefix')} ${formatPrice(srv.minPrice)}`.trim();

      return `
        <button type="button" class="service-card glass-panel" data-pick-service="${srv.serviceId}">
          <div class="service-top">
            <h3 class="service-name">${name}</h3>
            <span class="service-price">${priceStr}</span>
          </div>
          <p class="service-desc">${desc}</p>
          <div class="service-footer">
            <span>${srv.durationMin} ${t('minUnit')}</span>
            <span class="service-select-link">
              ${t('selectServiceAction')}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            </span>
          </div>
        </button>
      `;
    })
    .join('');
}

function renderBarbersSection() {
  const grid = document.getElementById('barbersGrid');
  if (!grid) return;

  grid.innerHTML = getActiveBarbers()
    .map((barber) => {
      const name = state.lang === 'kz' ? barber.nameKz : barber.nameRu;
      const role = state.lang === 'kz' ? barber.roleKz : barber.roleRu;
      const spec = state.lang === 'kz' ? barber.specKz : barber.specRu;
      const st = getBarberLiveStatus(barber.id);

      let statusText = t('statusNoSlotsToday');
      if (st.isFreeNow) statusText = t('statusFreeNow');
      else if (st.nearestTime) statusText = `${t('statusNearestAt')} ${st.nearestTime}`;

      return `
        <article class="barber-card glass-panel">
          <div class="barber-photo-wrap">
            <img src="${barber.photo || 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=640&q=80'}" alt="${name} — ${role}" loading="lazy" />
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
            <p class="barber-spec">${spec || ''}</p>
            <button type="button" class="btn btn-secondary btn-block" data-pick-barber="${barber.id}">
              ${t('selectBarberAction')}
            </button>
          </div>
        </article>
      `;
    })
    .join('');
}

function ensureValidSelections() {
  const activeBarbers = getActiveBarbers();
  if (activeBarbers.length > 0 && !activeBarbers.some((b) => b.id === state.selectedBarberId)) {
    state.selectedBarberId = activeBarbers[0].id;
  }
  const bServices = getBarberServices(state.selectedBarberId);
  if (bServices.length > 0 && !bServices.some((s) => s.serviceId === state.selectedServiceId)) {
    state.selectedServiceId = bServices[0].serviceId;
  }
  const { minDate, maxDate } = getBookingDateBounds();
  if (state.selectedDate < minDate) state.selectedDate = minDate;
  if (state.selectedDate > maxDate) state.selectedDate = maxDate;
}

function renderBookingStep1() {
  const container = document.getElementById('bookingBarbersList');
  if (!container) return;

  container.innerHTML = getActiveBarbers()
    .map((barber) => {
      const name = state.lang === 'kz' ? barber.nameKz : barber.nameRu;
      const role = state.lang === 'kz' ? barber.roleKz : barber.roleRu;
      const selected = state.selectedBarberId === barber.id ? 'selected' : '';
      return `
        <button type="button" class="select-barber-btn ${selected}" data-book-barber="${barber.id}">
          <img src="${barber.photo || 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=640&q=80'}" alt="${name}" />
          <div class="select-barber-info">
            <strong>${name}</strong>
            <span>${role}</span>
          </div>
        </button>
      `;
    })
    .join('');
}

function renderBookingStep2() {
  const container = document.getElementById('bookingServicesList');
  if (!container) return;

  const bServices = getBarberServices(state.selectedBarberId);
  if (bServices.length === 0) {
    container.innerHTML = `<p style="color:var(--text-muted);font-size:0.88rem;">У выбранного мастера пока нет активных услуг.</p>`;
    return;
  }

  container.innerHTML = bServices
    .map((srv) => {
      const name = state.lang === 'kz' ? srv.nameKz : srv.nameRu;
      const selected = state.selectedServiceId === srv.serviceId ? 'selected' : '';
      return `
        <button type="button" class="select-service-btn ${selected}" data-book-service="${srv.serviceId}">
          <div class="select-service-meta">
            <strong>${name}</strong>
            <small>${srv.durationMin} ${t('minUnit')}</small>
          </div>
          <span class="select-service-price">${formatPrice(srv.price)}</span>
        </button>
      `;
    })
    .join('');
}

function renderBookingStep3() {
  const { minDate, maxDate } = getBookingDateBounds();
  const [minY, minM] = minDate.split('-').map(Number);
  const [maxY, maxM] = maxDate.split('-').map(Number);

  const { year, month } = state.calendarMonth; // month: 0..11
  const minMonthNum = minY * 12 + (minM - 1);
  const maxMonthNum = maxY * 12 + (maxM - 1);
  let curMonthNum = year * 12 + month;

  if (curMonthNum < minMonthNum) {
    state.calendarMonth = { year: minY, month: minM - 1 };
    curMonthNum = minMonthNum;
  } else if (curMonthNum > maxMonthNum) {
    state.calendarMonth = { year: maxY, month: maxM - 1 };
    curMonthNum = maxMonthNum;
  }

  const viewY = state.calendarMonth.year;
  const viewM = state.calendarMonth.month; // 0..11

  document.getElementById('calMonthTitle').textContent = `${I18N[state.lang].months[viewM]} ${viewY}`;
  document.getElementById('calPrevMonthBtn').disabled = curMonthNum <= minMonthNum;
  document.getElementById('calNextMonthBtn').disabled = curMonthNum >= maxMonthNum;

  document.getElementById('calWeekdays').innerHTML = I18N[state.lang].weekdaysShort
    .map((w) => `<span>${w}</span>`)
    .join('');

  const firstDayUtc = new Date(Date.UTC(viewY, viewM, 1));
  const startOffset = (firstDayUtc.getUTCDay() + 6) % 7; // Monday = 0
  const daysInMonth = new Date(Date.UTC(viewY, viewM + 1, 0)).getUTCDate();

  let daysHtml = '';
  for (let i = 0; i < startOffset; i++) {
    daysHtml += `<span class="cal-day-spacer" aria-hidden="true"></span>`;
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const iso = `${viewY}-${String(viewM + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const inRange = iso >= minDate && iso <= maxDate;
    const selected = state.selectedDate === iso ? 'selected' : '';
    const hasFree = inRange ? dayHasFreeSlots(state.selectedBarberId, iso) : false;

    daysHtml += `
      <button
        type="button"
        class="cal-day-btn ${selected}"
        data-book-date="${iso}"
        ${inRange ? '' : 'disabled'}
        aria-label="${iso}"
        aria-selected="${selected ? 'true' : 'false'}"
      >
        <span>${day}</span>
        ${inRange ? `<span class="cal-day-dot ${hasFree ? 'has-free' : 'all-busy'}"></span>` : ''}
      </button>
    `;
  }
  document.getElementById('calDaysGrid').innerHTML = daysHtml;

  // Time Slots
  const slotsEl = document.getElementById('bookingSlotsList');
  if (state.selectedTime && isSlotUnavailable(state.selectedBarberId, state.selectedDate, state.selectedTime)) {
    state.selectedTime = null;
  }

  slotsEl.innerHTML = getAllSlots()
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
  const barber = state.barbers.find((b) => b.id === state.selectedBarberId);
  const service = getBarberServices(state.selectedBarberId).find((s) => s.serviceId === state.selectedServiceId);

  document.getElementById('sumBarberVal').textContent = barber
    ? state.lang === 'kz' ? barber.nameKz : barber.nameRu
    : '—';
  document.getElementById('sumServiceVal').textContent = service
    ? state.lang === 'kz' ? service.nameKz : service.nameRu
    : '—';
  document.getElementById('sumDateTimeVal').textContent = state.selectedTime
    ? `${state.selectedDate} • ${state.selectedTime}`
    : `${state.selectedDate} • —`;
  document.getElementById('sumPriceVal').textContent = service ? formatPrice(service.price) : '0 ₸';
}

// ============================================================================
// RBAC CABINETS RENDERING
// ============================================================================
function renderAuthOrCabinet() {
  const loginView = document.getElementById('authLoginView');
  const adminView = document.getElementById('adminCabinetView');
  const barberView = document.getElementById('barberCabinetView');
  const logoutBtn = document.getElementById('logoutBtn');
  const badge = document.getElementById('sessionUserBadge');
  const title = document.getElementById('adminModalTitle');

  if (!state.session) {
    loginView.hidden = false;
    adminView.hidden = true;
    barberView.hidden = true;
    logoutBtn.hidden = true;
    badge.hidden = true;
    title.textContent = 'Вход в панель управления';
    return;
  }

  loginView.hidden = true;
  logoutBtn.hidden = false;
  badge.hidden = false;

  if (state.session.role === 'admin') {
    adminView.hidden = false;
    barberView.hidden = true;
    title.textContent = 'Кабинет Администратора';
    badge.textContent = `ADMIN: ${state.session.login}`;
    renderAdminCabinet();
  } else {
    const me = state.barbers.find((b) => b.id === state.session.barberId);
    if (!me) {
      saveSession(null);
      renderAuthOrCabinet();
      return;
    }
    adminView.hidden = true;
    barberView.hidden = false;
    title.textContent = 'Личный кабинет Барбера';
    badge.textContent = `${me.nameRu} (@${me.login})`;
    renderBarberCabinet(me);
  }
}

function renderAdminCabinet() {
  document.querySelectorAll('[data-admin-tab]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.adminTab === state.adminActiveTab);
  });
  document.querySelectorAll('[data-admin-panel]').forEach((panel) => {
    panel.hidden = panel.dataset.adminPanel !== state.adminActiveTab;
  });

  const { minDate, maxDate, daysAhead } = getBookingDateBounds();
  const dateInput = document.getElementById('adminDateFilter');
  dateInput.min = minDate;
  dateInput.max = maxDate;
  if (!dateInput.value || dateInput.value < minDate || dateInput.value > maxDate) {
    dateInput.value = minDate;
  }

  const barberSelect = document.getElementById('adminBarberFilter');
  const prevBarber = barberSelect.value || 'all';
  barberSelect.innerHTML =
    `<option value="all" ${prevBarber === 'all' ? 'selected' : ''}>Все мастера</option>` +
    state.barbers.map((b) => `<option value="${b.id}" ${b.id === prevBarber ? 'selected' : ''}>${b.nameRu}</option>`).join('');

  const fDate = dateInput.value;
  const fBarber = barberSelect.value;
  const filteredBookings = state.bookings
    .filter((b) => b.date === fDate && (fBarber === 'all' || b.barberId === fBarber))
    .sort((a, b) => a.time.localeCompare(b.time));

  const statusLabels = { pending: 'Ожидает', completed: 'Выполнено', cancelled: 'Отменено' };
  document.getElementById('adminBookingsList').innerHTML = filteredBookings.length
    ? filteredBookings
        .map((b) => {
          const barber = state.barbers.find((x) => x.id === b.barberId);
          const telHref = `tel:+${b.clientPhone.replace(/\D/g, '')}`;
          const tgText = b.clientTelegram ? ` • TG: ${b.clientTelegram}` : '';
          return `
            <div class="admin-booking-item">
              <div class="admin-booking-info">
                <strong>${b.time} — ${b.clientName} (${b.clientPhone}${tgText}) <span class="status-pill ${b.status || 'pending'}">${statusLabels[b.status || 'pending']}</span></strong>
                <span>${barber?.nameRu || b.barberId} • ${b.serviceName || b.serviceId} • ${formatPrice(b.price)}</span>
              </div>
              <div class="admin-booking-actions">
                <a href="${telHref}" class="btn btn-secondary btn-sm">Позвонить</a>
                <button type="button" class="btn btn-ghost btn-sm" data-set-booking-status="${b.id}|completed">Выполнено</button>
                <button type="button" class="btn btn-danger btn-sm" data-set-booking-status="${b.id}|cancelled">Отменить</button>
              </div>
            </div>
          `;
        })
        .join('')
    : `<p style="color:var(--text-muted);font-size:0.88rem;">На выбранную дату записей нет.</p>`;

  const slotBarber = fBarber === 'all' ? state.barbers[0]?.id : fBarber;
  document.getElementById('adminSlotsGrid').innerHTML = slotBarber
    ? getAllSlots()
        .map((time) => {
          const key = `${slotBarber}_${fDate}_${time}`;
          const isBlocked = state.blockedSlots.some((s) => s.id === key);
          return `<button type="button" class="admin-slot-toggle ${isBlocked ? 'is-blocked' : ''}" data-admin-toggle-slot="${slotBarber}|${fDate}|${time}">${time} ${isBlocked ? '✕' : ''}</button>`;
        })
        .join('')
    : '';

  // Barbers Tab
  document.getElementById('adminBarbersList').innerHTML = state.barbers
    .map(
      (b) => `
      <div class="admin-booking-item">
        <div class="admin-booking-info">
          <strong>${b.nameRu} (${b.roleRu}) ${b.isActive === false ? '<span class="status-pill cancelled">Скрыт</span>' : ''}</strong>
          <span>@${b.login} • Ставка: ${b.commission}% • TG ID: ${b.tgChatId || 'Общий чат'}</span>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" data-edit-barber="${b.id}">Редактировать</button>
      </div>
    `
    )
    .join('');

  // Services Constructor Tab
  const uniqueServices = new Map();
  for (const s of state.barberServices) {
    if (!uniqueServices.has(s.serviceId)) {
      uniqueServices.set(s.serviceId, { serviceId: s.serviceId, nameRu: s.nameRu, count: 1, minPrice: s.price });
    } else {
      const entry = uniqueServices.get(s.serviceId);
      entry.count++;
      if (s.price < entry.minPrice) entry.minPrice = s.price;
    }
  }
  document.getElementById('adminServicesCatalogList').innerHTML = Array.from(uniqueServices.values())
    .map(
      (s) => `
      <div class="admin-booking-item">
        <div class="admin-booking-info">
          <strong>${s.nameRu}</strong>
          <span>Назначено мастерам: ${s.count} • от ${formatPrice(s.minPrice)}</span>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" data-edit-service="${s.serviceId}">Настроить</button>
      </div>
    `
    )
    .join('');

  renderServiceAssignmentsCheckboxes();
  renderAdminFinance();

  const currentAdmin = state.admins[0] || CONFIG.DEFAULT_ADMIN;
  const loginInput = document.getElementById('newAdminLogin');
  if (loginInput && !loginInput.value) loginInput.value = currentAdmin.login;
  const daysInput = document.getElementById('settingDaysAhead');
  if (daysInput) daysInput.value = daysAhead;
}

function renderServiceAssignmentsCheckboxes() {
  const container = document.getElementById('serviceBarberAssignments');
  if (!container) return;
  const editingId = state.editingServiceId;
  const basePrice = Number(document.getElementById('sBasePrice')?.value) || 6000;

  container.innerHTML = state.barbers
    .map((b) => {
      const existing = editingId
        ? state.barberServices.find((s) => s.barberId === b.id && s.serviceId === editingId)
        : null;
      const checked = editingId ? Boolean(existing) : true;
      const priceVal = existing ? existing.price : basePrice;
      return `
        <div class="assignment-row">
          <label class="checkbox-row">
            <input type="checkbox" data-assign-barber="${b.id}" ${checked ? 'checked' : ''} />
            <span>${b.nameRu} (${b.roleRu})</span>
          </label>
          <input type="number" min="500" step="100" data-assign-price="${b.id}" value="${priceVal}" aria-label="Цена для ${b.nameRu}" />
        </div>
      `;
    })
    .join('');
}

function renderAdminFinance() {
  const completed = state.bookings.filter((b) => b.status === 'completed');
  const totalRevenue = completed.reduce((acc, b) => acc + Number(b.price || 0), 0);
  let totalPayouts = 0;

  const rowsHtml = state.barbers
    .map((b) => {
      const myDone = completed.filter((x) => x.barberId === b.id);
      const rev = myDone.reduce((acc, x) => acc + Number(x.price || 0), 0);
      const payout = Math.round((rev * (Number(b.commission) || 50)) / 100);
      totalPayouts += payout;
      return `
        <div class="admin-booking-item">
          <div class="admin-booking-info">
            <strong>${b.nameRu} (${b.commission}%)</strong>
            <span>Выполнено: ${myDone.length} • Выручка: ${formatPrice(rev)}</span>
          </div>
          <strong style="font-family:var(--font-mono);color:var(--accent);">ЗП: ${formatPrice(payout)}</strong>
        </div>
      `;
    })
    .join('');

  document.getElementById('adminFinanceKpis').innerHTML = `
    <div class="kpi-card"><span>Выручка (Выполнено)</span><strong>${formatPrice(totalRevenue)}</strong></div>
    <div class="kpi-card"><span>Выплаты барберам</span><strong>${formatPrice(totalPayouts)}</strong></div>
    <div class="kpi-card"><span>Остаток кассы</span><strong>${formatPrice(totalRevenue - totalPayouts)}</strong></div>
  `;
  document.getElementById('adminFinanceTable').innerHTML = rowsHtml;
}

function renderBarberCabinet(me) {
  document.querySelectorAll('[data-barber-tab]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.barberTab === state.barberActiveTab);
  });
  document.querySelectorAll('[data-barber-panel]').forEach((panel) => {
    panel.hidden = panel.dataset.barberPanel !== state.barberActiveTab;
  });

  const { minDate, maxDate } = getBookingDateBounds();
  const dateInput = document.getElementById('barberDateFilter');
  dateInput.min = minDate;
  dateInput.max = maxDate;
  if (!dateInput.value || dateInput.value < minDate || dateInput.value > maxDate) {
    dateInput.value = minDate;
  }

  const fDate = dateInput.value;
  const myBookings = state.bookings
    .filter((b) => b.barberId === me.id && b.date === fDate)
    .sort((a, b) => a.time.localeCompare(b.time));

  const statusLabels = { pending: 'Ожидает', completed: 'Выполнено', cancelled: 'Отменено' };
  document.getElementById('barberBookingsList').innerHTML = myBookings.length
    ? myBookings
        .map((b) => {
          const telHref = `tel:+${b.clientPhone.replace(/\D/g, '')}`;
          const tgText = b.clientTelegram ? ` • TG: ${b.clientTelegram}` : '';
          return `
            <div class="admin-booking-item">
              <div class="admin-booking-info">
                <strong>${b.time} — ${b.clientName} (${b.clientPhone}${tgText}) <span class="status-pill ${b.status || 'pending'}">${statusLabels[b.status || 'pending']}</span></strong>
                <span>${b.serviceName} • ${formatPrice(b.price)}</span>
              </div>
              <div class="admin-booking-actions">
                <a href="${telHref}" class="btn btn-secondary btn-sm">Позвонить</a>
                <button type="button" class="btn btn-ghost btn-sm" data-set-booking-status="${b.id}|completed">Выполнено</button>
                <button type="button" class="btn btn-danger btn-sm" data-set-booking-status="${b.id}|cancelled">Отменить</button>
              </div>
            </div>
          `;
        })
        .join('')
    : `<p style="color:var(--text-muted);font-size:0.88rem;">На выбранную дату записей нет.</p>`;

  document.getElementById('barberSlotsGrid').innerHTML = getAllSlots()
    .map((time) => {
      const key = `${me.id}_${fDate}_${time}`;
      const isBlocked = state.blockedSlots.some((s) => s.id === key);
      return `<button type="button" class="admin-slot-toggle ${isBlocked ? 'is-blocked' : ''}" data-admin-toggle-slot="${me.id}|${fDate}|${time}">${time} ${isBlocked ? '✕' : ''}</button>`;
    })
    .join('');

  const myServices = getBarberServices(me.id, true);
  document.getElementById('barberServicesList').innerHTML = myServices.length
    ? myServices
        .map(
          (s) => `
        <div class="barber-srv-row">
          <div>
            <strong>${s.nameRu}</strong>
            <small style="display:block;color:var(--text-muted);">${s.durationMin} мин • ${s.isActive !== false ? 'Активна' : 'Отключена'}</small>
          </div>
          <div class="barber-srv-controls">
            <input type="number" min="500" step="100" value="${s.price}" id="priceInput_${s.id}" aria-label="Цена ${s.nameRu}" />
            <button type="button" class="btn btn-primary btn-sm" data-barber-save-price="${s.id}">Сохранить</button>
            <button type="button" class="btn btn-ghost btn-sm" data-barber-toggle-srv="${s.id}">${s.isActive !== false ? 'Скрыть' : 'Вкл'}</button>
          </div>
        </div>
      `
        )
        .join('')
    : `<p style="color:var(--text-muted);">У вас пока нет услуг.</p>`;

  const almaty = getAlmatyNow();
  const monthPrefix = almaty.dateStr.slice(0, 7);
  const myDoneAll = state.bookings.filter((b) => b.barberId === me.id && b.status === 'completed');
  const myDoneToday = myDoneAll.filter((b) => b.date === almaty.dateStr);
  const myDoneMonth = myDoneAll.filter((b) => b.date.startsWith(monthPrefix));
  const calcEarn = (arr) => Math.round((arr.reduce((a, b) => a + Number(b.price || 0), 0) * (Number(me.commission) || 50)) / 100);

  document.getElementById('barberStatsKpis').innerHTML = `
    <div class="kpi-card"><span>Выполнено сегодня</span><strong>${myDoneToday.length}</strong></div>
    <div class="kpi-card"><span>Заработок сегодня (${me.commission}%)</span><strong>${formatPrice(calcEarn(myDoneToday))}</strong></div>
    <div class="kpi-card"><span>Заработок за месяц</span><strong>${formatPrice(calcEarn(myDoneMonth))}</strong></div>
  `;
}

function onDataUpdated() {
  ensureValidSelections();
  renderHeroLiveStatus();
  renderServicesSection();
  renderBarbersSection();
  renderBookingStep1();
  renderBookingStep2();
  renderBookingStep3();
  renderBookingSummary();
  if (!document.getElementById('adminModal').hidden) {
    renderAuthOrCabinet();
  }
}

// ============================================================================
// EVENT LISTENERS
// ============================================================================
function resetBarberForm() {
  state.editingBarberId = null;
  document.getElementById('barberFormTitle').textContent = 'Новый барбер';
  document.getElementById('barberEditorForm').reset();
  document.getElementById('editBarberId').value = '';
  document.getElementById('bPasswordLabel').textContent = 'Пароль *';
  document.getElementById('bIsActive').checked = true;
  document.getElementById('deleteBarberInitBtn').hidden = true;
  document.getElementById('deleteBarberConfirmBox').hidden = true;
  document.getElementById('barberFormError').textContent = '';
}

function resetServiceForm() {
  state.editingServiceId = null;
  document.getElementById('serviceFormTitle').textContent = 'Новая услуга';
  document.getElementById('serviceConstructorForm').reset();
  document.getElementById('editServiceId').value = '';
  document.getElementById('sBasePrice').value = 6000;
  document.getElementById('sDuration').value = 60;
  renderServiceAssignmentsCheckboxes();
}

function selectDateAndSyncCalendar(isoDate) {
  const { minDate, maxDate } = getBookingDateBounds();
  if (isoDate < minDate || isoDate > maxDate) return;
  const [y, m] = isoDate.split('-').map(Number);
  state.selectedDate = isoDate;
  state.selectedTime = null;
  state.calendarMonth = { year: y, month: m - 1 };
  renderBookingStep3();
  renderBookingSummary();
}

function setupEventListeners() {
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.lang = btn.dataset.lang;
      document.querySelectorAll('.lang-btn').forEach((b) => b.classList.toggle('active', b === btn));
      applyTranslations();
      onDataUpdated();
    });
  });

  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  mobileMenuBtn?.addEventListener('click', () => {
    const isHidden = mobileDrawer.hasAttribute('hidden');
    if (isHidden) mobileDrawer.removeAttribute('hidden');
    else mobileDrawer.setAttribute('hidden', '');
    mobileMenuBtn.setAttribute('aria-expanded', String(isHidden));
  });
  mobileDrawer?.querySelectorAll('a').forEach((a) =>
    a.addEventListener('click', () => mobileDrawer.setAttribute('hidden', ''))
  );

  // Calendar Quick & Month Navigation
  document.getElementById('quickTodayBtn')?.addEventListener('click', () => {
    selectDateAndSyncCalendar(getBookingDateBounds().minDate);
  });
  document.getElementById('quickTomorrowBtn')?.addEventListener('click', () => {
    selectDateAndSyncCalendar(addDaysIso(getBookingDateBounds().minDate, 1));
  });
  document.getElementById('calPrevMonthBtn')?.addEventListener('click', () => {
    let { year, month } = state.calendarMonth;
    month -= 1;
    if (month < 0) {
      month = 11;
      year -= 1;
    }
    state.calendarMonth = { year, month };
    renderBookingStep3();
  });
  document.getElementById('calNextMonthBtn')?.addEventListener('click', () => {
    let { year, month } = state.calendarMonth;
    month += 1;
    if (month > 11) {
      month = 0;
      year += 1;
    }
    state.calendarMonth = { year, month };
    renderBookingStep3();
  });

  document.addEventListener('click', async (e) => {
    const servicePick = e.target.closest('[data-pick-service]');
    if (servicePick) {
      const srvId = servicePick.dataset.pickService;
      if (!getBarberServices(state.selectedBarberId).some((s) => s.serviceId === srvId)) {
        const provider = getActiveBarbers().find((b) => getBarberServices(b.id).some((s) => s.serviceId === srvId));
        if (provider) state.selectedBarberId = provider.id;
      }
      state.selectedServiceId = srvId;
      onDataUpdated();
      document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    const barberPick = e.target.closest('[data-pick-barber]');
    if (barberPick) {
      state.selectedBarberId = barberPick.dataset.pickBarber;
      ensureValidSelections();
      onDataUpdated();
      document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    const bookBarber = e.target.closest('[data-book-barber]');
    if (bookBarber) {
      state.selectedBarberId = bookBarber.dataset.bookBarber;
      ensureValidSelections();
      renderBookingStep1();
      renderBookingStep2();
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
    if (bookDate && !bookDate.disabled) {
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

    const authRoleBtn = e.target.closest('[data-auth-role]');
    if (authRoleBtn) {
      state.authRoleTab = authRoleBtn.dataset.authRole;
      document.querySelectorAll('[data-auth-role]').forEach((b) => {
        const active = b === authRoleBtn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      document.getElementById('authLoginLabel').textContent =
        state.authRoleTab === 'admin' ? 'Ник (логин) администратора' : 'Ник барбера';
      document.getElementById('authLoginInput').placeholder = state.authRoleTab === 'admin' ? 'admin' : 'azamat';
      document.getElementById('authLoginError').textContent = '';
      return;
    }

    const adminTabBtn = e.target.closest('[data-admin-tab]');
    if (adminTabBtn) {
      state.adminActiveTab = adminTabBtn.dataset.adminTab;
      renderAdminCabinet();
      return;
    }

    const barberTabBtn = e.target.closest('[data-barber-tab]');
    if (barberTabBtn) {
      state.barberActiveTab = barberTabBtn.dataset.barberTab;
      renderAuthOrCabinet();
      return;
    }

    const statusBtn = e.target.closest('[data-set-booking-status]');
    if (statusBtn) {
      const [id, status] = statusBtn.dataset.setBookingStatus.split('|');
      await updateBookingStatus(id, status);
      return;
    }

    const toggleSlotBtn = e.target.closest('[data-admin-toggle-slot]');
    if (toggleSlotBtn) {
      const [barberId, date, time] = toggleSlotBtn.dataset.adminToggleSlot.split('|');
      await toggleBlockedSlotRecord(barberId, date, time);
      return;
    }

    const editBarberBtn = e.target.closest('[data-edit-barber]');
    if (editBarberBtn) {
      const b = state.barbers.find((x) => x.id === editBarberBtn.dataset.editBarber);
      if (!b) return;
      state.editingBarberId = b.id;
      document.getElementById('barberFormTitle').textContent = `Редактирование: ${b.nameRu}`;
      document.getElementById('editBarberId').value = b.id;
      document.getElementById('bNameRu').value = b.nameRu || '';
      document.getElementById('bNameKz').value = b.nameKz || '';
      document.getElementById('bRoleRu').value = b.roleRu || '';
      document.getElementById('bRoleKz').value = b.roleKz || '';
      document.getElementById('bExp').value = b.expYears || 3;
      document.getElementById('bCommission').value = b.commission || 50;
      document.getElementById('bTgChatId').value = b.tgChatId || '';
      document.getElementById('bLogin').value = b.login || '';
      document.getElementById('bPassword').value = '';
      document.getElementById('bPasswordLabel').textContent = 'Сбросить пароль (оставьте пустым, чтобы не менять)';
      document.getElementById('bSpecRu').value = b.specRu || '';
      document.getElementById('bPhoto').value = b.photo || '';
      document.getElementById('bIsActive').checked = b.isActive !== false;
      document.getElementById('deleteBarberInitBtn').hidden = false;
      document.getElementById('deleteBarberConfirmBox').hidden = true;
      return;
    }

    const editSrvBtn = e.target.closest('[data-edit-service]');
    if (editSrvBtn) {
      const srvId = editSrvBtn.dataset.editService;
      const sample = state.barberServices.find((s) => s.serviceId === srvId);
      if (!sample) return;
      state.editingServiceId = srvId;
      document.getElementById('serviceFormTitle').textContent = `Услуга: ${sample.nameRu}`;
      document.getElementById('editServiceId').value = srvId;
      document.getElementById('sNameRu').value = sample.nameRu || '';
      document.getElementById('sNameKz').value = sample.nameKz || '';
      document.getElementById('sBasePrice').value = sample.price || 6000;
      document.getElementById('sDuration').value = sample.durationMin || 60;
      document.getElementById('sDescRu').value = sample.descRu || '';
      renderServiceAssignmentsCheckboxes();
      return;
    }

    const savePriceBtn = e.target.closest('[data-barber-save-price]');
    if (savePriceBtn) {
      const id = savePriceBtn.dataset.barberSavePrice;
      const srv = state.barberServices.find((s) => s.id === id);
      const val = Number(document.getElementById(`priceInput_${id}`)?.value);
      if (srv && val >= 500) await saveSingleBarberService({ ...srv, price: val });
      return;
    }

    const toggleSrvBtn = e.target.closest('[data-barber-toggle-srv]');
    if (toggleSrvBtn) {
      const id = toggleSrvBtn.dataset.barberToggleSrv;
      const srv = state.barberServices.find((s) => s.id === id);
      if (srv) await saveSingleBarberService({ ...srv, isActive: srv.isActive === false });
      return;
    }
  });

  const phoneInput = document.getElementById('clientPhone');
  phoneInput?.addEventListener('focus', (e) => {
    if (!e.target.value.trim()) e.target.value = '+7 (';
  });
  phoneInput?.addEventListener('blur', (e) => {
    if (e.target.value.trim() === '+7 (' || e.target.value.trim() === '+7') e.target.value = '';
  });
  phoneInput?.addEventListener('input', (e) => {
    e.target.value = formatPhoneMask(e.target.value);
    document.getElementById('phoneError').textContent = '';
  });
  document.getElementById('clientName')?.addEventListener('input', () => {
    document.getElementById('nameError').textContent = '';
  });

  // Booking Submit
  const bookingForm = document.getElementById('bookingForm');
  const submitBtn = document.getElementById('submitBookingBtn');
  bookingForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (state.isSubmitting) return;

    const nameInput = document.getElementById('clientName');
    const tgInput = document.getElementById('clientTelegram');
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

    state.isSubmitting = true;
    submitBtn.disabled = true;
    submitBtn.querySelector('.btn-label').textContent = t('btnConfirmLoading');
    submitBtn.querySelector('.btn-spinner').hidden = false;

    const barber = state.barbers.find((b) => b.id === state.selectedBarberId);
    const service = getBarberServices(state.selectedBarberId).find((s) => s.serviceId === state.selectedServiceId);

    try {
      const created = await createBookingRecord({
        barberId: state.selectedBarberId,
        serviceId: state.selectedServiceId,
        serviceName: service ? service.nameRu : state.selectedServiceId,
        date: state.selectedDate,
        time: state.selectedTime,
        clientName,
        clientPhone,
        clientTelegram: tgInput?.value.trim() || '',
        comment: commentInput.value.trim(),
        price: service ? service.price : 0,
      });

      await sendTelegramBookingNotification(created);
      state.lastCreatedBooking = created;
      showSuccessScreen(created, barber, service);
      bookingForm.reset();
      state.selectedTime = null;
    } catch (err) {
      globalErr.textContent = err.message === 'SLOT_TAKEN' ? t('errSlotTaken') : err.message || 'Ошибка записи';
      globalErr.hidden = false;
      renderBookingStep3();
    } finally {
      state.isSubmitting = false;
      submitBtn.disabled = false;
      submitBtn.querySelector('.btn-label').textContent = t('btnConfirm');
      submitBtn.querySelector('.btn-spinner').hidden = true;
    }
  });

  document.getElementById('downloadIcsBtn')?.addEventListener('click', () => {
    if (state.lastCreatedBooking) downloadICS(state.lastCreatedBooking);
  });
  document.getElementById('newBookingBtn')?.addEventListener('click', () => {
    document.getElementById('bookingSuccessView').hidden = true;
    document.getElementById('bookingFormView').hidden = false;
    onDataUpdated();
  });

  const adminModal = document.getElementById('adminModal');
  document.getElementById('openAdminBtn')?.addEventListener('click', () => {
    adminModal.hidden = false;
    renderAuthOrCabinet();
  });
  document.getElementById('closeAdminBtn')?.addEventListener('click', () => {
    adminModal.hidden = true;
  });
  adminModal?.addEventListener('click', (e) => {
    if (e.target === adminModal) adminModal.hidden = true;
  });
  document.getElementById('logoutBtn')?.addEventListener('click', () => {
    saveSession(null);
    document.getElementById('authLoginForm').reset();
    renderAuthOrCabinet();
  });

  document.getElementById('authLoginForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const login = document.getElementById('authLoginInput').value.trim().toLowerCase();
    const pass = document.getElementById('authPasswordInput').value;
    const errEl = document.getElementById('authLoginError');
    errEl.textContent = '';

    if (state.authRoleTab === 'admin') {
      const admin = state.admins.find((a) => a.login.toLowerCase() === login && a.password === pass);
      if (!admin) {
        errEl.textContent = 'Неверный логин или пароль администратора';
        return;
      }
      saveSession({ role: 'admin', login: admin.login });
      renderAuthOrCabinet();
    } else {
      const barber = state.barbers.find((b) => b.login.toLowerCase() === login && b.password === pass);
      if (!barber) {
        errEl.textContent = 'Неверный ник или пароль барбера';
        return;
      }
      saveSession({ role: 'barber', login: barber.login, barberId: barber.id });
      renderAuthOrCabinet();
    }
  });

  document.getElementById('adminDateFilter')?.addEventListener('change', renderAdminCabinet);
  document.getElementById('adminBarberFilter')?.addEventListener('change', renderAdminCabinet);
  document.getElementById('barberDateFilter')?.addEventListener('change', renderAuthOrCabinet);

  document.getElementById('newBarberBtn')?.addEventListener('click', resetBarberForm);
  document.getElementById('deleteBarberInitBtn')?.addEventListener('click', () => {
    document.getElementById('deleteBarberConfirmBox').hidden = false;
  });
  document.getElementById('deleteBarberCancelBtn')?.addEventListener('click', () => {
    document.getElementById('deleteBarberConfirmBox').hidden = true;
  });
  document.getElementById('deleteBarberConfirmBtn')?.addEventListener('click', async () => {
    if (!state.editingBarberId) return;
    await deleteBarberCascade(state.editingBarberId);
    resetBarberForm();
  });

  document.getElementById('barberEditorForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const errEl = document.getElementById('barberFormError');
    errEl.textContent = '';

    const existingId = document.getElementById('editBarberId').value;
    const login = document.getElementById('bLogin').value.trim().toLowerCase().replace(/\s+/g, '');
    const passInput = document.getElementById('bPassword').value;
    const existing = existingId ? state.barbers.find((b) => b.id === existingId) : null;

    if (!login) {
      errEl.textContent = 'Укажите уникальный ник барбера';
      return;
    }
    if (state.barbers.some((b) => b.login.toLowerCase() === login && b.id !== existingId)) {
      errEl.textContent = 'Этот ник уже занят другим барбером';
      return;
    }
    if (!existing && !passInput) {
      errEl.textContent = 'Задайте стартовый пароль для нового барбера';
      return;
    }

    const id = existingId || `${login}_${Date.now().toString(36)}`;
    const barberObj = {
      id,
      nameRu: document.getElementById('bNameRu').value.trim(),
      nameKz: document.getElementById('bNameKz').value.trim() || document.getElementById('bNameRu').value.trim(),
      roleRu: document.getElementById('bRoleRu').value.trim(),
      roleKz: document.getElementById('bRoleKz').value.trim() || document.getElementById('bRoleRu').value.trim(),
      expYears: Number(document.getElementById('bExp').value) || 3,
      commission: Number(document.getElementById('bCommission').value) || 50,
      tgChatId: document.getElementById('bTgChatId').value.trim(),
      login,
      password: passInput ? passInput : existing.password,
      specRu: document.getElementById('bSpecRu').value.trim(),
      specKz: document.getElementById('bSpecRu').value.trim(),
      photo:
        document.getElementById('bPhoto').value.trim() ||
        'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=640&q=80',
      isActive: document.getElementById('bIsActive').checked,
    };

    await saveBarberRecord(barberObj);
    resetBarberForm();
  });

  document.getElementById('newServiceBtn')?.addEventListener('click', resetServiceForm);
  document.getElementById('serviceConstructorForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const errEl = document.getElementById('serviceFormError');
    errEl.textContent = '';

    const nameRu = document.getElementById('sNameRu').value.trim();
    if (!nameRu) {
      errEl.textContent = 'Введите название услуги';
      return;
    }
    const serviceId = document.getElementById('editServiceId').value || `srv_${Date.now().toString(36)}`;
    const assignments = state.barbers.map((b) => ({
      barberId: b.id,
      checked: Boolean(document.querySelector(`[data-assign-barber="${b.id}"]`)?.checked),
      price: Number(document.querySelector(`[data-assign-price="${b.id}"]`)?.value) || 6000,
    }));

    await saveServiceAssignments(
      {
        serviceId,
        nameRu,
        nameKz: document.getElementById('sNameKz').value.trim() || nameRu,
        descRu: document.getElementById('sDescRu').value.trim(),
        durationMin: Number(document.getElementById('sDuration').value) || 60,
      },
      assignments
    );
    resetServiceForm();
  });

  document.getElementById('exportFinanceCsvBtn')?.addEventListener('click', () => {
    const completed = state.bookings.filter((b) => b.status === 'completed');
    const lines = ['Дата;Время;Барбер;Услуга;Клиент;Телефон;Сумма (KZT);Ставка (%);ЗП Барбера (KZT)'];
    for (const b of completed) {
      const barber = state.barbers.find((x) => x.id === b.barberId);
      const comm = barber ? Number(barber.commission) : 50;
      const payout = Math.round((Number(b.price) * comm) / 100);
      lines.push(
        `${b.date};${b.time};${barber?.nameRu || b.barberId};${b.serviceName};${b.clientName};${b.clientPhone};${b.price};${comm};${payout}`
      );
    }
    const blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nomad-cuts-finance-${getAlmatyNow().dateStr}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  });

  document.getElementById('adminCredentialsForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const login = document.getElementById('newAdminLogin').value.trim().toLowerCase();
    const pass = document.getElementById('newAdminPassword').value;
    const errEl = document.getElementById('adminCredError');
    const okEl = document.getElementById('adminCredSuccess');
    errEl.textContent = '';
    okEl.textContent = '';
    if (!login || pass.length < 3) {
      errEl.textContent = 'Укажите логин и пароль (минимум 3 символа)';
      return;
    }
    await saveAdminCredentials(login, pass);
    saveSession({ role: 'admin', login });
    okEl.textContent = 'Данные администратора обновлены!';
  });

  document.getElementById('systemSettingsForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const days = Math.min(180, Math.max(7, Number(document.getElementById('settingDaysAhead').value) || 60));
    await saveSystemSettings(days);
    document.getElementById('systemSettingsSuccess').textContent = `Глубина записи обновлена: ${days} дней`;
  });

  document.getElementById('barberAddServiceForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!state.session || state.session.role !== 'barber') return;
    const barberId = state.session.barberId;
    const nameRu = document.getElementById('bsNameRu').value.trim();
    const nameKz = document.getElementById('bsNameKz').value.trim() || nameRu;
    const price = Number(document.getElementById('bsPrice').value) || 4000;
    const durationMin = Number(document.getElementById('bsDuration').value) || 60;
    if (!nameRu) return;

    const serviceId = `srv_${Date.now().toString(36)}`;
    await saveSingleBarberService({
      id: `${barberId}__${serviceId}`,
      barberId,
      serviceId,
      nameRu,
      nameKz,
      descRu: '',
      descKz: '',
      price,
      durationMin,
      isActive: true,
    });
    e.target.reset();
  });

  document.getElementById('barberChangePasswordForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!state.session || state.session.role !== 'barber') return;
    const me = state.barbers.find((b) => b.id === state.session.barberId);
    const oldPass = document.getElementById('bOldPass').value;
    const newPass = document.getElementById('bNewPass').value;
    const errEl = document.getElementById('bPassError');
    const okEl = document.getElementById('bPassSuccess');
    errEl.textContent = '';
    okEl.textContent = '';

    if (!me || me.password !== oldPass) {
      errEl.textContent = 'Текущий пароль указан неверно';
      return;
    }
    if (newPass.length < 3) {
      errEl.textContent = 'Новый пароль должен быть не короче 3 символов';
      return;
    }
    await saveBarberRecord({ ...me, password: newPass });
    e.target.reset();
    okEl.textContent = 'Пароль успешно изменён!';
  });
}

function showSuccessScreen(booking, barber, service) {
  const formView = document.getElementById('bookingFormView');
  const successView = document.getElementById('bookingSuccessView');
  const detailsBox = document.getElementById('successDetailsBox');

  const barberName = state.lang === 'kz' ? barber?.nameKz : barber?.nameRu;
  const serviceName = state.lang === 'kz' ? service?.nameKz : service?.nameRu;

  detailsBox.innerHTML = `
    <div class="summary-row"><span>${t('sumBarber')}</span><strong>${barberName || booking.barberId}</strong></div>
    <div class="summary-row"><span>${t('sumService')}</span><strong>${serviceName || booking.serviceName}</strong></div>
    <div class="summary-row"><span>${t('sumDateTime')}</span><strong>${booking.date} • ${booking.time}</strong></div>
    <div class="summary-row summary-total"><span>${t('sumTotal')}</span><strong>${formatPrice(booking.price)}</strong></div>
  `;

  formView.hidden = true;
  successView.hidden = false;
}

// ============================================================================
// BOOTSTRAP & ALMATY MIDNIGHT ROLLOVER WATCHER
// ============================================================================
applyTranslations();
setupEventListeners();
initDataLayer();

setInterval(() => {
  const nowAlmaty = getAlmatyNow();
  if (nowAlmaty.dateStr !== state.lastAlmatyDate) {
    state.lastAlmatyDate = nowAlmaty.dateStr;
    onDataUpdated();
  } else {
    renderHeroLiveStatus();
    renderBarbersSection();
    renderBookingStep3();
  }
}, 30000);
