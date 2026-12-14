const STORAGE_KEY = 'learnspace-demo-state';
const LANG_OPTIONS = ['ru', 'uzl'];
const DEFAULT_LANG = 'ru';

const translations = {
  ru: {
    brand: 'LearnSpace',
    home: 'Главная',
    courses: 'Курсы',
    catalog: 'Каталог',
    student: 'Ученик',
    teacher: 'Преподаватель',
    admin: 'Админ',
    demoAccess: 'Демо-вход',
    login: 'Войти',
    logout: 'Выйти',
    contact: 'Контакты',
    bannerTitle: 'Современное образование для роста и успеха',
    bannerText: 'Объединяем академические знания, практические навыки и поддержку каждого ученика в одной платформе.',
    primaryCta: 'Записаться на курс',
    secondaryCta: 'Посмотреть каталог',
    popularCourses: 'Популярные курсы',
    whyLearn: 'Почему выбирают LearnSpace',
    teachers: 'Наши преподаватели',
    stats: 'Статистика центра',
    reviews: 'Отзывы учеников',
    faq: 'Частые вопросы',
    map: 'Адрес и карта',
    address: 'Ташкент, улица Навои 24',
    workHours: 'Пн-Сб: 09:00-19:00',
    courseSearch: 'Поиск курса',
    category: 'Категория',
    allCategories: 'Все категории',
    price: 'Цена',
    level: 'Уровень',
    sortBy: 'Сортировка',
    apply: 'Подать заявку',
    viewCourse: 'Подробнее',
    courseDetails: 'Детали курса',
    seatsLeft: 'свободных мест',
    availability: 'Свободные места',
    enroll: 'Записаться',
    enrollForm: 'Форма записи',
    selectGroup: 'Выбрать группу',
    firstName: 'Имя',
    lastName: 'Фамилия',
    phone: 'Телефон',
    email: 'Email',
    age: 'Возраст',
    languagePref: 'Предпочитаемый язык',
    comments: 'Комментарий',
    submit: 'Отправить',
    newStatus: 'Новая',
    activeCourses: 'Активные курсы',
    upcomingLessons: 'Ближайшие занятия',
    attendance: 'Посещаемость',
    performance: 'Успеваемость',
    homework: 'Домашние задания',
    notifications: 'Уведомления',
    payments: 'Платежи',
    dashboard: 'Dashboard',
    myCourses: 'Мои курсы',
    schedule: 'Расписание',
    tests: 'Тесты',
    profile: 'Профиль',
    finance: 'Финансы',
    adminPanel: 'Административная панель',
    userManagement: 'Управление пользователями',
    teacherManagement: 'Преподаватели',
    courseManagement: 'Курсы',
    groups: 'Группы',
    staff: 'Сотрудники',
    applications: 'Заявки',
    notificationsPanel: 'Уведомления',
    settings: 'Настройки',
    exportJson: 'Экспорт JSON',
    importJson: 'Импорт JSON',
    exportCsv: 'Экспорт CSV',
    restoreDemo: 'Восстановить demo',
    noAccess: 'Доступ ограничен',
    accessDenied: 'У вас нет доступа к этому разделу.',
    demoRoles: 'Демо-доступ',
    role: 'Роль',
    loginLabel: 'Логин',
    passwordLabel: 'Пароль',
    selectRole: 'Выберите роль',
    autoFill: 'Автоматически заполнить',
    enterSystem: 'Войти в систему',
    overview: 'Обзор',
    totalStudents: 'Всего учеников',
    totalTeachers: 'Преподавателей',
    totalCourses: 'Курсов',
    totalGroups: 'Групп',
    newApplications: 'Новые заявки',
    activeStudents: 'Активные студенты',
    monthlyIncome: 'Доход за месяц',
    debts: 'Задолженности',
    recentActions: 'Последние действия',
    upcomingLessonsPanel: 'Ближайшие занятия',
    searchPlaceholder: 'Поиск...',
    all: 'Все',
    addCourse: 'Добавить курс',
    save: 'Сохранить',
    cancel: 'Отмена',
    delete: 'Удалить',
    edit: 'Редактировать',
    status: 'Статус',
    published: 'Опубликован',
    draft: 'Черновик',
    courseTitle: 'Название курса',
    description: 'Описание',
    priceLabel: 'Стоимость',
    duration: 'Продолжительность',
    picture: 'Фотография',
    levelLabel: 'Уровень',
    sessions: 'Занятий',
    teacher: 'Преподаватель',
    group: 'Группа',
    room: 'Кабинет',
    payment: 'Оплата',
    amount: 'Сумма',
    dueDate: 'Дата оплаты',
    assignment: 'Домашнее задание',
    results: 'Результаты',
    test: 'Тест',
    present: 'Присутствовал',
    absent: 'Отсутствовал',
    late: 'Опоздал',
    start: 'Начало',
    end: 'Конец',
    progress: 'Прогресс',
    summary: 'Итог',
    yes: 'Да',
    no: 'Нет',
    actions: 'Действия',
    allFieldsRequired: 'Заполните все обязательные поля.'
  },
  en: {
    brand: 'LearnSpace',
    home: 'Home',
    courses: 'Courses',
    catalog: 'Catalog',
    student: 'Student',
    teacher: 'Teacher',
    admin: 'Admin',
    demoAccess: 'Demo kirish',
    login: 'Login',
    logout: 'Logout',
    contact: 'Contacts',
    bannerTitle: 'Modern education for growth and success',
    bannerText: 'We combine academic learning, practical skills and personal support in one platform.',
    primaryCta: 'Enroll now',
    secondaryCta: 'View catalog',
    popularCourses: 'Popular courses',
    whyLearn: 'Why choose LearnSpace',
    teachers: 'Our teachers',
    stats: 'Center statistics',
    reviews: 'Student reviews',
    faq: 'Frequently asked questions',
    map: 'Location',
    address: 'Tashkent, Navoi Street 24',
    workHours: 'Mon-Sat: 09:00-19:00',
    courseSearch: 'Search course',
    category: 'Category',
    allCategories: 'All categories',
    price: 'Price',
    level: 'Level',
    sortBy: 'Sort by',
    apply: 'Apply',
    viewCourse: 'View details',
    courseDetails: 'Course details',
    seatsLeft: 'seats left',
    availability: 'Seats available',
    enroll: 'Enroll',
    enrollForm: 'Enrollment form',
    selectGroup: 'Select group',
    firstName: 'First name',
    lastName: 'Last name',
    phone: 'Phone',
    email: 'Email',
    age: 'Age',
    languagePref: 'Preferred language',
    comments: 'Comment',
    submit: 'Submit',
    newStatus: 'New',
    activeCourses: 'Active courses',
    upcomingLessons: 'Upcoming lessons',
    attendance: 'Attendance',
    performance: 'Performance',
    homework: 'Homework',
    notifications: 'Notifications',
    payments: 'Payments',
    dashboard: 'Dashboard',
    myCourses: 'My courses',
    schedule: 'Schedule',
    tests: 'Tests',
    profile: 'Profile',
    finance: 'Finance',
    adminPanel: 'Admin panel',
    userManagement: 'User management',
    teacherManagement: 'Teachers',
    courseManagement: 'Courses',
    groups: 'Groups',
    staff: 'Staff',
    applications: 'Applications',
    notificationsPanel: 'Notifications',
    settings: 'Settings',
    exportJson: 'Export JSON',
    importJson: 'Import JSON',
    exportCsv: 'Export CSV',
    restoreDemo: 'Restore demo',
    noAccess: 'Access denied',
    accessDenied: 'You do not have access to this section.',
    demoRoles: 'Demo access',
    role: 'Role',
    loginLabel: 'Login',
    passwordLabel: 'Password',
    selectRole: 'Select role',
    autoFill: 'Auto-fill',
    enterSystem: 'Enter system',
    overview: 'Overview',
    totalStudents: 'Total students',
    totalTeachers: 'Teachers',
    totalCourses: 'Courses',
    totalGroups: 'Groups',
    newApplications: 'New applications',
    activeStudents: 'Active students',
    monthlyIncome: 'Monthly income',
    debts: 'Debts',
    recentActions: 'Recent actions',
    upcomingLessonsPanel: 'Upcoming lessons',
    searchPlaceholder: 'Search...',
    all: 'All',
    addCourse: 'Add course',
    save: 'Save',
    cancel: 'Cancel',
    delete: 'Delete',
    edit: 'Edit',
    status: 'Status',
    published: 'Published',
    draft: 'Draft',
    courseTitle: 'Course title',
    description: 'Description',
    priceLabel: 'Price',
    duration: 'Duration',
    picture: 'Image',
    levelLabel: 'Level',
    sessions: 'Sessions',
    teacher: 'Teacher',
    group: 'Group',
    room: 'Room',
    payment: 'Payment',
    amount: 'Amount',
    dueDate: 'Due date',
    assignment: 'Assignment',
    results: 'Results',
    test: 'Test',
    present: 'Present',
    absent: 'Absent',
    late: 'Late',
    start: 'Start',
    end: 'End',
    progress: 'Progress',
    summary: 'Summary',
    actions: 'Actions',
    allFieldsRequired: 'Please fill in all required fields.'
  },
  uzl: {
    brand: 'LearnSpace',
    home: 'Bosh sahifa',
    courses: 'Kurslar',
    catalog: 'Katalog',
    student: 'Talaba',
    teacher: 'O\'qituvchi',
    admin: 'Admin',
    demoAccess: 'Demo Access',
    login: 'Kirish',
    logout: 'Chiqish',
    contact: 'Kontaktlar',
    bannerTitle: 'O\'sish va muvaffaqiyat uchun zamonaviy ta\'lim',
    bannerText: 'Biz akademik bilimlar, amaliy ko\'nikmalar va har bir talabani qo\'llab-quvvatlaymiz.',
    primaryCta: 'Kursga yozilish',
    secondaryCta: 'Katalogni ko\'rish',
    popularCourses: 'Mashhur kurslar',
    whyLearn: 'Nega LearnSpace?',
    teachers: 'O\'qituvchilarimiz',
    stats: 'Markaz statistikasi',
    reviews: 'Talabalar fikrlari',
    faq: 'Tez-tez beriladigan savollar',
    map: 'Manzil va xarita',
    address: 'Toshkent, Navoi ko\'chasi 24',
    workHours: 'Du-Sha: 09:00-19:00',
    courseSearch: 'Kurs qidirish',
    category: 'Kategoriya',
    allCategories: 'Barcha kategoriyalar',
    price: 'Narx',
    level: 'Daraja',
    sortBy: 'Saralash',
    apply: 'Ariza qoldirish',
    viewCourse: 'Batafsil',
    courseDetails: 'Kurs tafsilotlari',
    seatsLeft: 'bo\'sh joylar',
    availability: 'Bo\'sh joylar',
    enroll: 'Yozilish',
    enrollForm: 'Yozilish formasi',
    selectGroup: 'Guruh tanlang',
    firstName: 'Ism',
    lastName: 'Familiya',
    phone: 'Telefon',
    email: 'Email',
    age: 'Yosh',
    languagePref: 'Afzal ko\'rilgan til',
    comments: 'Izoh',
    submit: 'Yuborish',
    newStatus: 'Yangi',
    activeCourses: 'Faol kurslar',
    upcomingLessons: 'Yaqin darslar',
    attendance: 'Davomat',
    performance: 'Natijalar',
    homework: 'Uy vazifalari',
    notifications: 'Bildirishnomalar',
    payments: 'To\'lovlar',
    dashboard: 'Dashboard',
    myCourses: 'Mening kurslarim',
    schedule: 'Jadval',
    tests: 'Testlar',
    profile: 'Profil',
    finance: 'Moliya',
    adminPanel: 'Admin panel',
    userManagement: 'Foydalanuvchilar',
    teacherManagement: 'O\'qituvchilar',
    courseManagement: 'Kurslar',
    groups: 'Guruhlar',
    staff: 'Xodimlar',
    applications: 'Arizalar',
    notificationsPanel: 'Bildirishnomalar',
    settings: 'Sozlamalar',
    exportJson: 'JSON eksport',
    importJson: 'JSON import',
    exportCsv: 'CSV eksport',
    restoreDemo: 'Demo tiklash',
    noAccess: 'Kirish taqiqlangan',
    accessDenied: 'Ushbu bo\'limga kirishga ruxsatingiz yo\'q.',
    demoRoles: 'Demo kirish',
    role: 'Rol',
    loginLabel: 'Login',
    passwordLabel: 'Parol',
    selectRole: 'Rolni tanlang',
    autoFill: 'Avto-to\'ldirish',
    enterSystem: 'Tizimga kirish',
    overview: 'Umumiy ko\'rinish',
    totalStudents: 'Jami talaba',
    totalTeachers: 'O\'qituvchilar',
    totalCourses: 'Kurslar',
    totalGroups: 'Guruhlar',
    newApplications: 'Yangi arizalar',
    activeStudents: 'Faol talabalar',
    monthlyIncome: 'Oylik daromad',
    debts: 'Qarzlar',
    recentActions: 'So\'ngi harakatlar',
    upcomingLessonsPanel: 'Yaqin darslar',
    searchPlaceholder: 'Qidiruv...',
    all: 'Hammasi',
    addCourse: 'Kurs qo\'shish',
    save: 'Saqlash',
    cancel: 'Bekor qilish',
    delete: 'O\'chirish',
    edit: 'Tahrirlash',
    status: 'Holat',
    published: 'Chop etilgan',
    draft: 'Qoralama',
    courseTitle: 'Kurs nomi',
    description: 'Tavsif',
    priceLabel: 'Narx',
    duration: 'Davomiyligi',
    picture: 'Rasm',
    levelLabel: 'Daraja',
    sessions: 'Darslar',
    teacher: 'O\'qituvchi',
    group: 'Guruh',
    room: 'Xona',
    payment: 'To\'lov',
    amount: 'Miqdor',
    dueDate: 'To\'lov sanasi',
    assignment: 'Uy vazifasi',
    results: 'Natijalar',
    test: 'Test',
    present: 'Mavjud',
    absent: 'Yo\'q',
    late: 'Kechikkan',
    start: 'Boshlanish',
    end: 'Tugash',
    progress: 'Progress',
    summary: 'Umumlashtirish',
    actions: 'Harakatlar',
    allFieldsRequired: 'Barcha majburiy maydonlarni to\'ldiring.'
  },
  uzc: {
    brand: 'LearnSpace',
    home: 'Бош саҳифа',
    courses: 'Курслар',
    catalog: 'Каталог',
    student: 'Талаба',
    teacher: 'Ўқитувчи',
    admin: 'Админ',
    demoAccess: 'Demo Access',
    login: 'Кириш',
    logout: 'Чиқиш',
    contact: 'Контактлар',
    bannerTitle: 'Ўсиш ва муваффақият учун замонавий таълим',
    bannerText: 'Биз академик билимлар, амалий кўникмалар ва ҳар бир талабани қўллаб-қувватлаймиз.',
    primaryCta: 'Курсга ёзилиш',
    secondaryCta: 'Каталогни кўриш',
    popularCourses: 'Машҳур курслар',
    whyLearn: 'Нега LearnSpace?',
    teachers: 'Ўқитувчиларимиз',
    stats: 'Марказ статистикаси',
    reviews: 'Талабалар фикрлари',
    faq: 'Тез-тез бериладиган саволлар',
    map: 'Манзил ва харита',
    address: 'Тошкент, Навоий кўчаси 24',
    workHours: 'Ду-Ша: 09:00-19:00',
    courseSearch: 'Курс қидириш',
    category: 'Категория',
    allCategories: 'Барча категориялар',
    price: 'Нарх',
    level: 'Даража',
    sortBy: 'Саралаш',
    apply: 'Ариза қолдириш',
    viewCourse: 'Батафсил',
    courseDetails: 'Курс тафсилотлари',
    seatsLeft: 'бўш жойлар',
    availability: 'Бўш жойлар',
    enroll: 'Ёзилиш',
    enrollForm: 'Ёзилиш формаси',
    selectGroup: 'Гуруҳ танланг',
    firstName: 'Исм',
    lastName: 'Фамилия',
    phone: 'Телефон',
    email: 'Email',
    age: 'Ёш',
    languagePref: 'Афзал кўрилган тил',
    comments: 'Изоҳ',
    submit: 'Юбориш',
    newStatus: 'Янги',
    activeCourses: 'Фаол курслар',
    upcomingLessons: 'Яқин дарслар',
    attendance: 'Давомат',
    performance: 'Натижалар',
    homework: 'Уй вазифалари',
    notifications: 'Билдиришномалар',
    payments: 'Тўловлар',
    dashboard: 'Dashboard',
    myCourses: 'Менинг курсларим',
    schedule: 'Жадвал',
    tests: 'Тестлар',
    profile: 'Профил',
    finance: 'Молия',
    adminPanel: 'Админ панел',
    userManagement: 'Фойдаланувчилар',
    teacherManagement: 'Ўқитувчилар',
    courseManagement: 'Курслар',
    groups: 'Гуруҳлар',
    staff: 'Ходимлар',
    applications: 'Аризалар',
    notificationsPanel: 'Билдиришномалар',
    settings: 'Созламалар',
    exportJson: 'JSON экспорт',
    importJson: 'JSON импорт',
    exportCsv: 'CSV экспорт',
    restoreDemo: 'Demo тиклаш',
    noAccess: 'Кириш тақиқланган',
    accessDenied: 'Ушбу бўлимга киришга руҳсатингиз йўқ.',
    demoRoles: 'Demo кириш',
    role: 'Рол',
    loginLabel: 'Login',
    passwordLabel: 'Парол',
    selectRole: 'Ролни танланг',
    autoFill: 'Авто-то\'лдириш',
    enterSystem: 'Тизимга кириш',
    overview: 'Умумий кўриниш',
    totalStudents: 'Жами талабалар',
    totalTeachers: 'Ўқитувчилар',
    totalCourses: 'Курслар',
    totalGroups: 'Гуруҳлар',
    newApplications: 'Янги аризалар',
    activeStudents: 'Фаол талабалар',
    monthlyIncome: 'Ойллик даромад',
    debts: 'Қарзлар',
    recentActions: 'Сўнгги ҳаракатлар',
    upcomingLessonsPanel: 'Яқин дарслар',
    searchPlaceholder: 'Қидирув...',
    all: 'Ҳаммаси',
    addCourse: 'Курс қўшиш',
    save: 'Сақлаш',
    cancel: 'Бекор қилиш',
    delete: 'Ўчириш',
    edit: 'Таҳрирлаш',
    status: 'Ҳолат',
    published: 'Чоп этилган',
    draft: 'Қоралама',
    courseTitle: 'Курс номи',
    description: 'Тавсиф',
    priceLabel: 'Нарх',
    duration: 'Давомийлиги',
    picture: 'Расм',
    levelLabel: 'Даража',
    sessions: 'Дарслар',
    teacher: 'Ўқитувчи',
    group: 'Гуруҳ',
    room: 'Хона',
    payment: 'Тўлов',
    amount: 'Миқдор',
    dueDate: 'Тўлов санаси',
    assignment: 'Уй вазифаси',
    results: 'Натижалар',
    test: 'Тест',
    present: 'Мавжуд',
    absent: 'Йўқ',
    late: 'Кечиккан',
    start: 'Бошланиш',
    end: 'Тугаш',
    progress: 'Progress',
    summary: 'Умумлаштириш',
    actions: 'Ҳаракатлар',
    allFieldsRequired: 'Барча мажбурий майдонларни тўлдиринг.'
  }
};

const defaultDemo = {
  language: DEFAULT_LANG,
  currentPage: 'home',
  session: null,
  catalogFilters: { search: '', category: 'all', price: 'all', level: 'all', sort: 'popular' },
  site: {
    logo: 'LearnSpace',
    address: 'Tashkent, Navoi Street 24',
    phone: '+998 90 123 45 67',
    email: 'hello@learnspace.uz',
    hours: 'Mon-Sat: 09:00-19:00',
    socials: { instagram: '@learnspace.uz', telegram: '@learnspace', youtube: 'LearnSpace' },
    heroImage: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=900&q=80'
    ]
  },
  teachers: [],
  students: [],
  courses: [],
  groups: [],
  applications: [],
  schedule: [],
  assignments: [],
  tests: [],
  attendance: [],
  payments: [],
  notifications: [],
  finance: [],
  actions: [],
  users: []
};

const state = structuredClone(defaultDemo);

function formatMoney(value) {
  return `${new Intl.NumberFormat(state.language === 'uzl' ? 'uz-UZ' : 'ru-RU').format(value)} ${getSiteText('currency')}`;
}

function localizedLevel(level) {
  const levels = {
    Beginner: getSiteText('beginner'),
    Intermediate: getSiteText('intermediate'),
    Advanced: getSiteText('advanced')
  };
  return levels[level] || level;
}

function localizedDuration(duration) {
  const match = String(duration || '').match(/^(\d+)\s+(weeks|months)$/);
  if (!match) return duration;
  const [, amount, unit] = match;
  if (state.language === 'uzl') return `${amount} ${unit === 'weeks' ? 'hafta' : 'oy'}`;
  if (unit === 'months') return `${amount} ${amount === '1' ? 'месяц' : 'месяцев'}`;
  return `${amount} ${amount === '1' ? 'неделя' : amount < 5 ? 'недели' : 'недель'}`;
}

function localizedExperience(experience) {
  const years = Number.parseInt(experience, 10);
  if (!Number.isFinite(years)) return experience;
  return state.language === 'uzl' ? `${years} yil tajriba` : `${years} лет опыта`;
}

function localizedCourseTitle(course) {
  const titles = {
    'course-english-a2': ['Английский для начинающих', 'Boshlang‘ichlar uchun ingliz tili'],
    'course-ielts': ['Подготовка к IELTS', 'IELTS tayyorgarligi'],
    'course-math': ['Математика для школы', 'Maktab matematikasi'],
    'course-frontend': ['Frontend-разработка', 'Frontend dasturlash'],
    'course-backend': ['Backend-разработка', 'Backend dasturlash'],
    'course-design': ['Графический дизайн', 'Grafik dizayn'],
    'course-marketing': ['Цифровой маркетинг', 'Raqamli marketing'],
    'course-university': ['Подготовка к поступлению', 'Universitetga tayyorgarlik'],
    'course-english-advanced': ['Английский для работы', 'Ish uchun ingliz tili'],
    'course-robotics': ['Робототехника', 'Robototexnika'],
    'course-photo': ['Фотография и визуальный контент', 'Fotosurat va vizual kontent'],
    'course-qa': ['Тестирование ПО', 'Dasturiy ta’minotni testlash'],
    'course-python': ['Python-разработка', 'Python dasturlash'],
    'course-data-analytics': ['Аналитика данных', 'Ma’lumotlar tahlili'],
    'course-uiux': ['UI/UX-дизайн', 'UI/UX dizayn'],
    'course-mobile': ['Разработка мобильных приложений', 'Mobil ilovalar yaratish'],
    'course-cybersecurity': ['Кибербезопасность', 'Kiberxavfsizlik asoslari'],
    'course-product': ['Управление IT-продуктом', 'IT mahsulot boshqaruvi']
  };
  return titles[course.id]?.[state.language === 'uzl' ? 1 : 0] || course.title?.[state.language] || course.title?.ru;
}

function localizedSpecialty(specialty) {
  if (state.language === 'ru') {
    const labels = {
      English: 'Английский язык',
      'Academic Math': 'Математика',
      IELTS: 'Подготовка к IELTS',
      'Frontend Development': 'Frontend-разработка',
      'Backend Development': 'Backend-разработка',
      'Graphic Design': 'Графический дизайн',
      Marketing: 'Цифровой маркетинг',
      'University Preparation': 'Подготовка к поступлению'
    };
    return labels[specialty] || specialty;
  }
  const labels = {
    English: 'Ingliz tili',
    'Academic Math': 'Matematika',
    IELTS: 'IELTS tayyorgarligi',
    'Frontend Development': 'Frontend dasturlash',
    'Backend Development': 'Backend dasturlash',
    'Graphic Design': 'Grafik dizayn',
    Marketing: 'Raqamli marketing',
    'University Preparation': 'Universitetga tayyorgarlik'
  };
  return labels[specialty] || specialty;
}

function localizedCategory(course) {
  const source = course.category?.[state.language] || course.category?.ru || '';
  const labels = state.language === 'ru'
    ? {
        English: 'Английский язык',
        Mathematics: 'Математика',
        'Graphic Design': 'Графический дизайн',
        'Digital Marketing': 'Цифровой маркетинг',
        'Frontend Development': 'Frontend-разработка',
        'Backend Development': 'Backend-разработка',
        'University Preparation': 'Подготовка к поступлению',
        'Other courses': 'Другие курсы',
        'Data Analytics': 'Аналитика данных',
        'UI/UX Design': 'UI/UX-дизайн',
        'Mobile Development': 'Мобильная разработка',
        Cybersecurity: 'Кибербезопасность',
        'Product Management': 'Управление продуктом',
        Python: 'Python-разработка'
      }
    : {
        English: 'Ingliz tili',
        Mathematics: 'Matematika',
        'Математика': 'Matematika',
        'Graphic Design': 'Grafik dizayn',
        'Digital Marketing': 'Raqamli marketing',
        'Frontend Development': 'Frontend dasturlash',
        'Backend Development': 'Backend dasturlash',
        'University Preparation': 'Universitetga tayyorgarlik',
        'Other courses': 'Boshqa kurslar',
        'Data Analytics': 'Ma’lumotlar tahlili',
        'UI/UX Design': 'UI/UX dizayn',
        'Mobile Development': 'Mobil dasturlash',
        Cybersecurity: 'Kiberxavfsizlik',
        'Product Management': 'Mahsulot boshqaruvi',
        Python: 'Python dasturlash'
      };
  return labels[source] || source;
}

function getText(key) {
  const langMap = translations[state.language] || translations.ru;
  return langMap[key] || key;
}

const siteCopy = {
  ru: {
    academy: 'IT-АКАДЕМИЯ В ТАШКЕНТЕ',
    heroTitle: 'Освой профессию. Создай своё будущее.',
    heroText: 'Практические курсы по программированию, дизайну и английскому. Учитесь у практиков, собирайте портфолио и двигайтесь к первой работе.',
    heroCta: 'Выбрать курс',
    heroNote: 'Набор в новые группы открыт',
    heroProof: 'Практика с первого занятия',
    studentsLabel: 'учеников в системе',
    programsLabel: 'курсов',
    mentorsLabel: 'преподавателей',
    outcomesLabel: 'учебных групп',
    coursesEyebrow: 'НАПРАВЛЕНИЯ',
    coursesTitle: 'Выберите, с чего начать',
    coursesText: 'Понятная программа, регулярная практика и обратная связь наставника на каждом этапе.',
    allCourses: 'Все курсы',
    lessonCount: 'занятий',
    durationUnit: 'месяцев',
    fromPrice: 'от',
    details: 'Программа курса',
    whyEyebrow: 'КАК МЫ УЧИМ',
    whyTitle: 'Не просто уроки — навыки для реальной работы',
    whyText: 'Учебный процесс строится вокруг практики: от первого задания до проекта, который можно показать работодателю.',
    feature1Title: 'Практика на каждом занятии',
    feature1Text: 'Разбираете реальные задачи и сразу применяете новые знания.',
    feature2Title: 'Портфолио по итогам курса',
    feature2Text: 'Создаёте собственные проекты и учитесь презентовать результат.',
    feature3Title: 'Наставник рядом',
    feature3Text: 'Получаете разбор работы, ответы на вопросы и план дальнейшего роста.',
    feature4Title: 'Понятный маршрут',
    feature4Text: 'Последовательно проходите темы от основы до уверенного уровня.',
    stepsTitle: 'Как проходит обучение',
    step1Title: 'Оставьте заявку',
    step1Text: 'Менеджер поможет выбрать направление и удобное расписание.',
    step2Title: 'Познакомьтесь с программой',
    step2Text: 'Обсудите цель обучения и начальный уровень с куратором.',
    step3Title: 'Учитесь и практикуйтесь',
    step3Text: 'Занимайтесь в небольшой группе и собирайте портфолио.',
    teachersEyebrow: 'КОМАНДА',
    teachersTitle: 'Наставники, которые работают в индустрии',
    reviewsEyebrow: 'ОТЗЫВЫ',
    reviewsTitle: 'Результаты учеников говорят сами за себя',
    review1: '«До курса я только смотрела уроки. Здесь наконец начала делать проекты сама — и собрала первое портфолио».',
    review2: '«Понравилось, что наставник разбирает код подробно. После курса смог пройти техническое собеседование на стажировку».',
    review3: '«Удобное расписание после работы и много разговорной практики. На IELTS стала увереннее говорить».',
    faqTitle: 'Вопросы перед стартом',
    faq1q: 'Нужен ли опыт, чтобы начать?',
    faq1a: 'Для курсов начального уровня специальная подготовка не нужна. Программа начинается с основ.',
    faq2q: 'Как проходят занятия?',
    faq2a: 'Занятия проходят очно в Ташкенте в небольших группах. Формат и расписание уточняются для каждого курса.',
    faq3q: 'Будут ли практические проекты?',
    faq3a: 'Да. В течение обучения вы выполняете задания и собираете проекты для портфолио.',
    faq4q: 'Как узнать, какой курс мне подходит?',
    faq4a: 'Оставьте заявку — менеджер расскажет о программах и поможет подобрать направление.',
    contactTitle: 'Обсудим ваш план обучения?',
    contactText: 'Оставьте номер — расскажем о курсах, расписании и ближайшем старте групп.',
    contactAction: 'Оставить заявку',
    addressLabel: 'Адрес',
    hoursLabel: 'График работы',
    footerText: 'Практическое обучение для тех, кто хочет расти в технологиях.',
    freeConsult: 'Бесплатная консультация',
    loadingText: 'Заявка отправлена. Мы скоро свяжемся с вами.',
    filterPrice: 'Стоимость',
    filterLevel: 'Уровень',
    filterSort: 'Сначала популярные',
    priceLow: 'Сначала дешевле',
    priceHigh: 'Сначала дороже',
    nameSort: 'По названию',
    currency: 'сум',
    chooseGroup: 'Выберите группу',
    courseNoGroups: 'Уточните расписание у менеджера',
    lessonUnit: 'занятий',
    categoryEnglish: 'Английский язык',
    categoryMath: 'Математика',
    categoryOther: 'Другое',
    beginner: 'Начальный',
    intermediate: 'Средний',
    advanced: 'Продвинутый',
    contactSent: 'Заявка отправлена — скоро вам позвоним'
  },
  uzl: {
    academy: 'TOSHKENTDAGI IT AKADEMIYA',
    heroTitle: 'Kasbni o‘rganing. Kelajagingizni yarating.',
    heroText: 'Dasturlash, dizayn va ingliz tili bo‘yicha amaliy kurslar. Tajribali mutaxassislardan o‘rganing, portfolio yarating va ilk ish sari qadam qo‘ying.',
    heroCta: 'Kursni tanlash',
    heroNote: 'Yangi guruhlarga qabul boshlandi',
    heroProof: 'Birinchi darsdan amaliyot',
    studentsLabel: 'nafar o‘quvchi',
    programsLabel: 'ta kurs',
    mentorsLabel: 'nafar o‘qituvchi',
    outcomesLabel: 'ta o‘quv guruhi',
    coursesEyebrow: 'YO‘NALISHLAR',
    coursesTitle: 'O‘zingizga mos yo‘nalishni tanlang',
    coursesText: 'Aniq dastur, muntazam amaliyot va har bir bosqichda mentor fikri.',
    allCourses: 'Barcha kurslar',
    lessonCount: 'dars',
    durationUnit: 'oy',
    fromPrice: 'dan',
    details: 'Kurs dasturi',
    whyEyebrow: 'TA’LIM USULI',
    whyTitle: 'Shunchaki dars emas — haqiqiy ish uchun ko‘nikmalar',
    whyText: 'Ta’lim amaliyotga asoslangan: birinchi topshiriqdan ish beruvchiga ko‘rsata oladigan loyihagacha.',
    feature1Title: 'Har darsda amaliyot',
    feature1Text: 'Haqiqiy vazifalarni tahlil qilib, yangi bilimni darhol qo‘llaysiz.',
    feature2Title: 'Kurs yakunida portfolio',
    feature2Text: 'Mustaqil loyihalar yaratib, natijani taqdim etishni o‘rganasiz.',
    feature3Title: 'Mentor yordami',
    feature3Text: 'Ishingiz bo‘yicha fikr, savollarga javob va keyingi rivojlanish rejasini olasiz.',
    feature4Title: 'Aniq o‘quv yo‘li',
    feature4Text: 'Mavzularni asoslardan ishonchli darajagacha bosqichma-bosqich o‘rganasiz.',
    stepsTitle: 'Ta’lim qanday o‘tadi',
    step1Title: 'Ariza qoldiring',
    step1Text: 'Menejer yo‘nalish va qulay jadvalni tanlashga yordam beradi.',
    step2Title: 'Dastur bilan tanishing',
    step2Text: 'Maqsadingiz va boshlang‘ich darajangizni kurator bilan muhokama qiling.',
    step3Title: 'O‘rganing va amaliyot qiling',
    step3Text: 'Kichik guruhda o‘qib, portfolio uchun loyihalar yarating.',
    teachersEyebrow: 'JAMOA',
    teachersTitle: 'Soha ichida ishlaydigan mentorlar',
    reviewsEyebrow: 'FIKRLAR',
    reviewsTitle: 'Talabalar natijalari — eng yaxshi tavsiya',
    review1: '“Kursgacha faqat video darslarni ko‘rardim. Bu yerda o‘zim loyiha qilishni boshladim va ilk portfoliomni tayyorladim.”',
    review2: '“Mentor kodimni batafsil tahlil qiladi. Kursdan keyin stajirovka uchun texnik suhbatdan o‘tdim.”',
    review3: '“Ishdan keyingi qulay jadval va ko‘p suhbat amaliyoti bor. IELTS’da ancha ishonchli gapira boshladim.”',
    faqTitle: 'Boshlashdan oldin savollar',
    faq1q: 'Boshlash uchun tajriba kerakmi?',
    faq1a: 'Boshlang‘ich kurslar uchun avvalgi tajriba shart emas. Dastur asoslardan boshlanadi.',
    faq2q: 'Darslar qanday o‘tadi?',
    faq2a: 'Darslar Toshkentda kichik guruhlarda, oflayn o‘tadi. Format va jadval kursga qarab belgilanadi.',
    faq3q: 'Amaliy loyihalar bo‘ladimi?',
    faq3a: 'Ha. O‘qish davomida topshiriqlarni bajarib, portfolio uchun loyihalar yaratasiz.',
    faq4q: 'Qaysi kurs menga mosligini qanday bilaman?',
    faq4a: 'Ariza qoldiring — menejer dasturlar haqida aytib, yo‘nalish tanlashga yordam beradi.',
    contactTitle: 'Ta’lim rejangizni birga tuzamizmi?',
    contactText: 'Telefon raqamingizni qoldiring — kurslar, jadval va guruhlar boshlanishi haqida aytamiz.',
    contactAction: 'Ariza qoldirish',
    addressLabel: 'Manzil',
    hoursLabel: 'Ish vaqti',
    footerText: 'Texnologiyalar sohasida o‘sishni istaganlar uchun amaliy ta’lim.',
    freeConsult: 'Bepul maslahat',
    loadingText: 'Arizangiz yuborildi. Tez orada siz bilan bog‘lanamiz.',
    filterPrice: 'Narxi',
    filterLevel: 'Daraja',
    filterSort: 'Avval mashhurlari',
    priceLow: 'Avval arzonlari',
    priceHigh: 'Avval qimmatlari',
    nameSort: 'Nomi bo‘yicha',
    currency: 'so‘m',
    chooseGroup: 'Guruhni tanlang',
    courseNoGroups: 'Jadvalni menejerdan aniqlang',
    lessonUnit: 'dars',
    categoryEnglish: 'Ingliz tili',
    categoryMath: 'Matematika',
    categoryOther: 'Boshqa',
    beginner: 'Boshlang‘ich',
    intermediate: 'O‘rta',
    advanced: 'Yuqori',
    contactSent: 'Ariza yuborildi — tez orada qo‘ng‘iroq qilamiz'
  }
};

function getSiteText(key) {
  return siteCopy[state.language]?.[key] || siteCopy.ru[key] || key;
}

function getCourseCategoryLabel(course) {
  if (!course) return '';
  return typeof course.category === 'string' ? course.category : course.category?.[state.language] || 'General';
}

function buildDemoData() {
  const teacherList = [
    { id: 'teacher-1', name: 'Diana Karimova', email: 'diana@learnspace.uz', phone: '+998 90 112 34 56', specialty: 'English', experience: '8 years', photo: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=800&q=80' },
    { id: 'teacher-2', name: 'Sardor Tursunov', email: 'sardor@learnspace.uz', phone: '+998 91 123 45 67', specialty: 'Academic Math', experience: '10 years', photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80' },
    { id: 'teacher-3', name: 'Nodira Akhmedova', email: 'nodira@learnspace.uz', phone: '+998 90 765 43 21', specialty: 'IELTS', experience: '7 years', photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80' },
    { id: 'teacher-4', name: 'Otabek Nematov', email: 'otabek@learnspace.uz', phone: '+998 93 221 34 55', specialty: 'Frontend Development', experience: '6 years', photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80' },
    { id: 'teacher-5', name: 'Laylo Mirzaeva', email: 'laylo@learnspace.uz', phone: '+998 94 345 67 89', specialty: 'Graphic Design', experience: '5 years', photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=800&q=80' },
    { id: 'teacher-6', name: 'Aziz Zokirov', email: 'aziz@learnspace.uz', phone: '+998 97 567 89 01', specialty: 'Backend Development', experience: '9 years', photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80' },
    { id: 'teacher-7', name: 'Malika Obidova', email: 'malika@learnspace.uz', phone: '+998 95 345 22 11', specialty: 'Marketing', experience: '4 years', photo: 'https://images.unsplash.com/photo-1546961329-78bef0414d7c?auto=format&fit=crop&w=800&q=80' },
    { id: 'teacher-8', name: 'Jasur Mukhamedov', email: 'jasur@learnspace.uz', phone: '+998 90 812 44 33', specialty: 'University Preparation', experience: '12 years', photo: 'https://images.unsplash.com/photo-1504593811423-6dd665756598?auto=format&fit=crop&w=800&q=80' }
  ];

  const studentNames = [
    'Akmal Ismailov', 'Nargiza Karimova', 'Bahrom Rakhimov', 'Sevara Makhmudova', 'Alisher Saidov',
    'Mehrinoz Yusupova', 'Dilshod Mirzayev', 'Asal Shukurova', 'Farrukh Rasulov', 'Nilufar Nuralieva',
    'Samandar Tashkentov', 'Madina Salimova', 'Javohir Bakerov', 'Shakhnoza Usmanova', 'Rustam Tadjiev',
    'Ozoda Bakhodirova', 'Ulugbek Makhmudov', 'Maftuna Abdullayeva', 'Bekzod Sultonov', 'Gulnora Navruzova',
    'Anvar Aliyev', 'Mavluda Ubaydova', 'Husan Isakov', 'Nodirakhon Yuldasheva', 'Valisher Atakhanov',
    'Dildora Khudayberdieva', 'Imron Saparov', 'Mira Hamroyeva', 'Timur Boboev', 'Shirin Ziyadullaeva'
  ];

  const students = studentNames.map((name, index) => ({
    id: `student-${index + 1}`,
    name,
    email: `${name.toLowerCase().replace(/\s+/g, '.')}@mail.uz`,
    phone: `+998 9${index % 9}0 ${10 + index}0 ${20 + index}2 ${30 + index}4`,
    birthDate: '2004-01-11',
    language: index % 2 === 0 ? 'English' : 'Russian',
    photo: `https://images.unsplash.com/${index % 2 === 0 ? 'photo-1544005313-94ddf0286df2' : 'photo-1524504388940-b1c1722653e1'}?auto=format&fit=crop&w=800&q=80`,
    courses: [],
    status: 'active',
    debt: index % 5 === 0 ? 1500000 : 0
  }));

  const courses = [
    { id: 'course-english-a2', title: { ru: 'English for Beginners', en: 'English for Beginners', uzl: 'Ingliz tili boshlang\'ich', uzc: 'Инглиз тили бошлангич' }, category: { ru: 'English', en: 'English', uzl: 'Ingliz tili', uzc: 'Инглиз тили' }, description: { ru: 'Курс для начинающих с акцентом на разговорную речь и базовую грамматику.', en: 'A beginner course focused on speaking confidence and basic grammar.', uzl: 'Boshlang\'ich darajadagi kurs so\'zlashuv va asosiy grammatika ustida ishlaydi.', uzc: 'Бошлангич даражадаги курс сўзлашув ва асосий грамматика устида ишлайди.' }, teacherId: 'teacher-1', duration: '8 weeks', level: 'A1-A2', price: 2800000, sessions: 16, seats: 12, image: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&w=1200&q=80', status: 'published' },
    { id: 'course-ielts', title: { ru: 'IELTS Preparation', en: 'IELTS Preparation', uzl: 'IELTS tayyorgarlik', uzc: 'IELTS тайёргарлик' }, category: { ru: 'IELTS', en: 'IELTS', uzl: 'IELTS', uzc: 'IELTS' }, description: { ru: 'Комплексная подготовка к IELTS с практикой чтения, письма, аудирования и говорения.', en: 'Comprehensive IELTS preparation with speaking, writing, reading and listening practice.', uzl: 'IELTS tayyorgarligi: o\'qish, yozish, tinglash va gapirish amaliyoti.', uzc: 'IELTS тайёргарлиги: ўқиш, ёзиш, тинлаш ва гапириш амалиёти.' }, teacherId: 'teacher-3', duration: '12 weeks', level: 'B1-B2', price: 4200000, sessions: 24, seats: 10, image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80', status: 'published' },
    { id: 'course-math', title: { ru: 'Математика для школы', en: 'School Mathematics', uzl: 'Maktab matematikasi', uzc: 'Мактаб математикаси' }, category: { ru: 'Математика', en: 'Mathematics', uzl: 'Matematika', uzc: 'Математика' }, description: { ru: 'Курс по алгебре и геометрии для подготовки к экзаменам и контрольным.', en: 'Algebra and geometry course for school exams and performance improvement.', uzl: 'Algebra va geometriya bo\'yicha maktab imtihonlariga tayyorgarlik kursi.', uzc: 'Алгебра ва геометрия бўйича мактаб имтиҳонларига тайёргарлик курси.' }, teacherId: 'teacher-2', duration: '10 weeks', level: 'A2-B1', price: 3000000, sessions: 20, seats: 14, image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=80', status: 'published' },
    { id: 'course-frontend', title: { ru: 'Frontend Development', en: 'Frontend Development', uzl: 'Frontend dasturlash', uzc: 'Frontend дастурлаш' }, category: { ru: 'Frontend Development', en: 'Frontend Development', uzl: 'Frontend dasturlash', uzc: 'Frontend дастурлаш' }, description: { ru: 'Создание интерфейсов на HTML, CSS и JavaScript с современными практиками.', en: 'Build interfaces with HTML, CSS and JavaScript using modern front-end practices.', uzl: 'HTML, CSS va JavaScript bilan zamonaviy interfeyslar yaratish.', uzc: 'HTML, CSS ва JavaScript билан замонавий интерфейслар яратиш.' }, teacherId: 'teacher-4', duration: '14 weeks', level: 'Intermediate', price: 6500000, sessions: 28, seats: 16, image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80', status: 'published' },
    { id: 'course-backend', title: { ru: 'Backend Development', en: 'Backend Development', uzl: 'Backend dasturlash', uzc: 'Backend дастурлаш' }, category: { ru: 'Backend Development', en: 'Backend Development', uzl: 'Backend dasturlash', uzc: 'Backend дастурлаш' }, description: { ru: 'Разработка серверной логики, API и баз данных для надежных систем.', en: 'Server-side architecture, APIs and database design for scalable systems.', uzl: 'Server-side loyihalar, API va ma\'lumotlar bazasi uchun dasturlash.', uzc: 'Server-side лойиҳалар, API ва маълумотлар базаси учун дастурлаш.' }, teacherId: 'teacher-6', duration: '16 weeks', level: 'Intermediate', price: 7600000, sessions: 32, seats: 12, image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80', status: 'published' },
    { id: 'course-design', title: { ru: 'Graphic Design', en: 'Graphic Design', uzl: 'Grafik dizayn', uzc: 'График дизайн' }, category: { ru: 'Graphic Design', en: 'Graphic Design', uzl: 'Grafik dizayn', uzc: 'График дизайн' }, description: { ru: 'Изучение композиции, типографики, цветовых решений и визуального брендинга.', en: 'Design fundamentals, typography, color systems and branding for creative work.', uzl: 'Kompozitsiya, tipografiya, ranglar va brending asoslari.', uzc: 'Композиция, типография, ранглар ва брендинг асослари.' }, teacherId: 'teacher-5', duration: '10 weeks', level: 'Beginner', price: 3400000, sessions: 20, seats: 8, image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80', status: 'published' },
    { id: 'course-marketing', title: { ru: 'Digital Marketing', en: 'Digital Marketing', uzl: 'Raqamli marketing', uzc: 'Рақамли маркетинг' }, category: { ru: 'Digital Marketing', en: 'Digital Marketing', uzl: 'Raqamli marketing', uzc: 'Рақамли маркетинг' }, description: { ru: 'SEO, контент, таргетинг и работа с социальными сетями для брендов.', en: 'SEO, content, social media and targeting strategies for modern brands.', uzl: 'SEO, kontent va ijtimoiy tarmoqlar strategiyasi.', uzc: 'SEO, контент ва ижтимоий тармоқлар стратегияси.' }, teacherId: 'teacher-7', duration: '8 weeks', level: 'A2-B1', price: 3200000, sessions: 16, seats: 13, image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80', status: 'published' },
    { id: 'course-university', title: { ru: 'Подготовка к университету', en: 'University Preparation', uzl: 'Universitetga tayyorgarlik', uzc: 'Университетга тайёргарлик' }, category: { ru: 'Подготовка к университету', en: 'University Preparation', uzl: 'Universitetga tayyorgarlik', uzc: 'Университетга тайёргарлик' }, description: { ru: 'Подготовка к экзаменам, эссе и академическому английскому языку.', en: 'Exam strategies, academic writing and preparation for admissions.', uzl: 'Imtihon strategiyasi, akademik yozuv va qabul jarayoni.', uzc: 'Имтиҳон стратегияси, академик ёзиш ва қабул жараёни.' }, teacherId: 'teacher-8', duration: '12 weeks', level: 'B2', price: 3900000, sessions: 24, seats: 11, image: 'university-prep.svg', status: 'published' },
    { id: 'course-english-advanced', title: { ru: 'Business English', en: 'Business English', uzl: 'Biznes ingliz tili', uzc: 'Бизнес инглиз тили' }, category: { ru: 'English', en: 'English', uzl: 'Ingliz tili', uzc: 'Инглиз тили' }, description: { ru: 'Развитие делового английского для общения, презентаций и переговоров.', en: 'Develop professional communication and presentation skills in English.', uzl: 'Biznes ingliz tilini rivojlantirish uchun kurs.', uzc: 'Бизнес инглиз тилини ривожлантириш учун курс.' }, teacherId: 'teacher-1', duration: '9 weeks', level: 'B1-B2', price: 3500000, sessions: 18, seats: 9, image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80', status: 'published' },
    { id: 'course-robotics', title: { ru: 'Робототехника', en: 'Robotics', uzl: 'Robototexnika', uzc: 'Робототехника' }, category: { ru: 'Другие курсы', en: 'Other courses', uzl: 'Boshqa kurslar', uzc: 'Бошқа курслар' }, description: { ru: 'Базовый курс по робототехнике и логическому программированию.', en: 'Hands-on robotics and logic programming for younger learners.', uzl: 'Robototexnika va mantiqiy dasturlash asoslari.', uzc: 'Робототехника ва мантиқий дастурлаш асослари.' }, teacherId: 'teacher-6', duration: '10 weeks', level: 'Beginner', price: 3100000, sessions: 20, seats: 12, image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80', status: 'published' },
    { id: 'course-photo', title: { ru: 'Фотография и сторис', en: 'Photography & Stories', uzl: 'Fotosurat va hikoya', uzc: 'Фотосурот ва ҳикоя' }, category: { ru: 'Другие курсы', en: 'Other courses', uzl: 'Boshqa kurslar', uzc: 'Бошқа курслар' }, description: { ru: 'Работа с камерой, светом и созданием визуальных историй.', en: 'Creative camera and storytelling course for beginners and enthusiasts.', uzl: 'Kamera, yorug\'lik va vizual hikoyalar yasalishi.', uzc: 'Камера, ёруғлик ва визуал ҳикоялар яратиши.' }, teacherId: 'teacher-5', duration: '6 weeks', level: 'Beginner', price: 2800000, sessions: 12, seats: 15, image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80', status: 'published' },
    { id: 'course-qa', title: { ru: 'QA / Тестирование', en: 'QA Testing', uzl: 'QA / sinov', uzc: 'QA / синов' }, category: { ru: 'Другие курсы', en: 'Other courses', uzl: 'Boshqa kurslar', uzc: 'Бошқа курслар' }, description: { ru: 'Основы автоматизации тестирования и анализа качества приложений.', en: 'Testing basics, bug reporting and QA workflows in digital products.', uzl: 'Sinovlar va sifat nazorati asoslari.', uzc: 'Синовлар ва сифат назорати асослари.' }, teacherId: 'teacher-6', duration: '8 weeks', level: 'Intermediate', price: 3700000, sessions: 16, seats: 10, image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1200&q=80', status: 'published' },
    { id: 'course-python', title: { ru: 'Python-разработка', en: 'Python Programming', uzl: 'Python dasturlash', uzc: 'Python дастурлаш' }, category: { ru: 'Python', en: 'Python', uzl: 'Python dasturlash', uzc: 'Python дастурлаш' }, description: { ru: 'Изучите Python с нуля: синтаксис, функции, работа с файлами и создание небольших приложений.', en: 'Learn Python from the basics: syntax, functions, files and small applications.', uzl: 'Python’ni noldan o‘rganing: sintaksis, funksiyalar, fayllar va sodda ilovalar.', uzc: 'Python’ни нолдан ўрганинг: синтаксис, функциялар, файллар ва содда иловалар.' }, teacherId: 'teacher-6', duration: '12 weeks', level: 'Beginner', price: 4800000, sessions: 24, seats: 12, image: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&w=1200&q=80', status: 'published' },
    { id: 'course-data-analytics', title: { ru: 'Аналитика данных', en: 'Data Analytics', uzl: 'Ma’lumotlar tahlili', uzc: 'Маълумотлар таҳлили' }, category: { ru: 'Data Analytics', en: 'Data Analytics', uzl: 'Ma’lumotlar tahlili', uzc: 'Маълумотлар таҳлили' }, description: { ru: 'Работа с таблицами, SQL и визуализацией данных для поиска полезных выводов.', en: 'Use spreadsheets, SQL and data visualization to find useful insights.', uzl: 'Jadvallar, SQL va ma’lumotlarni vizual ko‘rsatish orqali tahlil qilish.', uzc: 'Жадваллар, SQL ва маълумотларни визуал кўрсатиш орқали таҳлил қилиш.' }, teacherId: 'teacher-7', duration: '12 weeks', level: 'Beginner', price: 5200000, sessions: 24, seats: 12, image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80', status: 'published' },
    { id: 'course-uiux', title: { ru: 'UI/UX-дизайн', en: 'UI/UX Design', uzl: 'UI/UX dizayn', uzc: 'UI/UX дизайн' }, category: { ru: 'UI/UX Design', en: 'UI/UX Design', uzl: 'UI/UX dizayn', uzc: 'UI/UX дизайн' }, description: { ru: 'Исследуйте пользовательские сценарии и создавайте удобные интерфейсы в Figma.', en: 'Research user needs and design clear, usable interfaces in Figma.', uzl: 'Foydalanuvchi ehtiyojlarini o‘rganib, Figma’da qulay interfeyslar yarating.', uzc: 'Фойдаланувчи эҳтиёжларини ўрганиб, Figma’да қулай интерфейслар яратинг.' }, teacherId: 'teacher-5', duration: '10 weeks', level: 'Beginner', price: 4200000, sessions: 20, seats: 10, image: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=1200&q=80', status: 'published' },
    { id: 'course-mobile', title: { ru: 'Разработка мобильных приложений', en: 'Mobile App Development', uzl: 'Mobil ilovalar yaratish', uzc: 'Мобил иловалар яратиш' }, category: { ru: 'Mobile Development', en: 'Mobile Development', uzl: 'Mobil dasturlash', uzc: 'Мобил дастурлаш' }, description: { ru: 'Освойте основы Flutter и соберите мобильное приложение для Android и iOS.', en: 'Learn Flutter fundamentals and build an app for Android and iOS.', uzl: 'Flutter asoslarini o‘rganib, Android va iOS uchun ilova yarating.', uzc: 'Flutter асосларини ўрганиб, Android ва iOS учун илова яратинг.' }, teacherId: 'teacher-4', duration: '16 weeks', level: 'Intermediate', price: 6800000, sessions: 32, seats: 12, image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1200&q=80', status: 'published' },
    { id: 'course-cybersecurity', title: { ru: 'Кибербезопасность', en: 'Cybersecurity Basics', uzl: 'Kiberxavfsizlik asoslari', uzc: 'Киберхавфсизлик асослари' }, category: { ru: 'Cybersecurity', en: 'Cybersecurity', uzl: 'Kiberxavfsizlik', uzc: 'Киберхавфсизлик' }, description: { ru: 'Разберитесь в основах сетевой безопасности, защите данных и безопасной работе в интернете.', en: 'Explore network security, data protection and safe online practices.', uzl: 'Tarmoq xavfsizligi, ma’lumotlarni himoyalash va internetdan xavfsiz foydalanishni o‘rganing.', uzc: 'Тармоқ хавфсизлиги, маълумотларни ҳимоялаш ва интернетдан хавфсиз фойдаланишни ўрганинг.' }, teacherId: 'teacher-6', duration: '10 weeks', level: 'Beginner', price: 4500000, sessions: 20, seats: 10, image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=1200&q=80', status: 'published' },
    { id: 'course-product', title: { ru: 'Управление IT-продуктом', en: 'IT Product Management', uzl: 'IT mahsulot boshqaruvi', uzc: 'IT маҳсулот бошқаруви' }, category: { ru: 'Product Management', en: 'Product Management', uzl: 'Mahsulot boshqaruvi', uzc: 'Маҳсулот бошқаруви' }, description: { ru: 'Научитесь исследовать потребности пользователей, формировать требования и планировать развитие продукта.', en: 'Learn user research, requirements planning and product roadmapping.', uzl: 'Foydalanuvchilar ehtiyojini o‘rganish, talablarni tuzish va mahsulot rejasini ishlab chiqishni o‘rganing.', uzc: 'Фойдаланувчилар эҳтиёжини ўрганиш, талабларни тузиш ва маҳсулот режасини ишлаб чиқишни ўрганинг.' }, teacherId: 'teacher-7', duration: '8 weeks', level: 'Beginner', price: 3900000, sessions: 16, seats: 12, image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80', status: 'published' }
  ];

  const groups = [
    { id: 'group-1', name: 'English A2-01', courseId: 'course-english-a2', teacherId: 'teacher-1', students: ['student-1', 'student-2', 'student-3', 'student-4', 'student-5'], maxStudents: 12, room: 'A-101', startDate: '2025-09-01', endDate: '2025-12-15', schedule: 'Mon/Wed 18:00', status: 'active' },
    { id: 'group-2', name: 'IELTS Intensive', courseId: 'course-ielts', teacherId: 'teacher-3', students: ['student-6', 'student-7', 'student-8', 'student-9'], maxStudents: 10, room: 'B-205', startDate: '2025-09-03', endDate: '2025-12-25', schedule: 'Tue/Thu 18:00', status: 'active' },
    { id: 'group-3', name: 'Math Core', courseId: 'course-math', teacherId: 'teacher-2', students: ['student-10', 'student-11', 'student-12', 'student-13'], maxStudents: 14, room: 'C-102', startDate: '2025-09-05', endDate: '2025-12-10', schedule: 'Mon/Wed/Fri 16:00', status: 'active' },
    { id: 'group-4', name: 'Frontend Bootcamp', courseId: 'course-frontend', teacherId: 'teacher-4', students: ['student-14', 'student-15', 'student-16', 'student-17', 'student-18'], maxStudents: 16, room: 'D-204', startDate: '2025-09-01', endDate: '2025-12-30', schedule: 'Mon/Wed 19:00', status: 'active' },
    { id: 'group-5', name: 'Design Sprint', courseId: 'course-design', teacherId: 'teacher-5', students: ['student-19', 'student-20', 'student-21', 'student-22'], maxStudents: 8, room: 'E-110', startDate: '2025-09-10', endDate: '2025-11-20', schedule: 'Tue/Thu 17:00', status: 'active' },
    { id: 'group-6', name: 'Marketing Essentials', courseId: 'course-marketing', teacherId: 'teacher-7', students: ['student-23', 'student-24', 'student-25'], maxStudents: 13, room: 'A-210', startDate: '2025-09-02', endDate: '2025-11-30', schedule: 'Sat 10:00', status: 'active' }
  ];

  const schedule = [
    { id: 'lesson-1', groupId: 'group-1', title: 'Speaking practice', date: '2025-11-18', startTime: '18:00', endTime: '19:30', room: 'A-101', status: 'scheduled', teacherId: 'teacher-1' },
    { id: 'lesson-2', groupId: 'group-2', title: 'Listening lab', date: '2025-11-20', startTime: '18:00', endTime: '19:30', room: 'B-205', status: 'scheduled', teacherId: 'teacher-3' },
    { id: 'lesson-3', groupId: 'group-4', title: 'JavaScript DOM', date: '2025-11-22', startTime: '19:00', endTime: '20:30', room: 'D-204', status: 'scheduled', teacherId: 'teacher-4' },
    { id: 'lesson-4', groupId: 'group-3', title: 'Algebra review', date: '2025-11-19', startTime: '16:00', endTime: '17:30', room: 'C-102', status: 'rescheduled', teacherId: 'teacher-2' }
  ];

  const assignments = [
    { id: 'hw-1', groupId: 'group-1', title: 'Vocabulary topic 3', description: 'Prepare 10 sentences with travel vocabulary and practice speaking.', dueDate: '2025-11-18', teacherId: 'teacher-1', status: 'open' },
    { id: 'hw-2', groupId: 'group-2', title: 'Essay review', description: 'Write a 250-word essay about education in modern society.', dueDate: '2025-11-21', teacherId: 'teacher-3', status: 'submitted' },
    { id: 'hw-3', groupId: 'group-4', title: 'Portfolio landing page', description: 'Create a landing page using HTML and CSS with one contact form.', dueDate: '2025-11-24', teacherId: 'teacher-4', status: 'checked' },
    { id: 'hw-4', groupId: 'group-3', title: 'Quadratic equations', description: 'Solve 15 equations and describe the steps.', dueDate: '2025-11-17', teacherId: 'teacher-2', status: 'open' }
  ];

  const tests = [
    { id: 'test-1', title: 'Grammar checkpoint', minutes: 25, questions: [{ q: 'Choose the correct sentence.', options: ['He go every day.', 'He goes every day.', 'He going every day.', 'He is go every day.'], answer: 1, explanation: { ru: 'В Present Simple после he, she или it к глаголу обычно добавляется окончание -s: he goes.', uzl: 'Present Simple zamonida he, she yoki it bilan fe’lga odatda -s qo‘shiladi: he goes.' } }, { q: 'Select the past tense form.', options: ['eat', 'eats', 'ate', 'eating'], answer: 2, explanation: { ru: 'Eat — неправильный глагол. Его форма Past Simple — ate.', uzl: 'Eat — noto‘g‘ri fe’l. Uning Past Simple shakli — ate.' } }], groupId: 'group-1' },
    { id: 'test-2', title: 'IELTS reading', minutes: 30, questions: [{ q: 'What is the main purpose of the passage?', options: ['To entertain', 'To describe a method', 'To explain a challenge', 'To insult'], answer: 2, explanation: { ru: 'Нужно определить основную мысль текста. В этом учебном примере автор объясняет проблему и связанный с ней вызов.', uzl: 'Matnning asosiy g‘oyasini aniqlash kerak. Ushbu namunada muallif muammo va u bilan bog‘liq qiyinchilikni tushuntiradi.' } }], groupId: 'group-2' },
    { id: 'test-3', title: 'JavaScript DOM basics', minutes: 35, questions: [{ q: 'Which method selects element by ID?', options: ['querySelector', 'getElementById', 'getClass', 'select'], answer: 1, explanation: { ru: 'Метод document.getElementById() находит элемент по значению его атрибута id.', uzl: 'document.getElementById() metodi elementni uning id atributi qiymati bo‘yicha topadi.' } }], groupId: 'group-4' }
  ];

  const attendance = [
    { id: 'att-1', studentId: 'student-1', groupId: 'group-1', date: '2025-11-14', status: 'present' },
    { id: 'att-2', studentId: 'student-2', groupId: 'group-1', date: '2025-11-14', status: 'late' },
    { id: 'att-3', studentId: 'student-6', groupId: 'group-2', date: '2025-11-15', status: 'present' },
    { id: 'att-4', studentId: 'student-10', groupId: 'group-3', date: '2025-11-16', status: 'absent' },
    { id: 'att-5', studentId: 'student-14', groupId: 'group-4', date: '2025-11-18', status: 'present' }
  ];

  const payments = [
    { id: 'pay-1', studentId: 'student-1', amount: 2800000, date: '2025-10-15', status: 'paid', method: 'Card' },
    { id: 'pay-2', studentId: 'student-6', amount: 4200000, date: '2025-10-17', status: 'paid', method: 'Cash' },
    { id: 'pay-3', studentId: 'student-14', amount: 6500000, date: '2025-10-18', status: 'installment', method: 'Bank transfer' },
    { id: 'pay-4', studentId: 'student-22', amount: 3400000, date: '2025-11-01', status: 'pending', method: 'Card' }
  ];

  const applications = [
    { id: 'app-1', studentName: 'Amina Sodikova', phone: '+998 91 555 22 33', courseId: 'course-frontend', group: 'Frontend Bootcamp', date: '2025-11-10', comment: 'Interested in online learning schedule.', status: 'new' },
    { id: 'app-2', studentName: 'Shoxrukh Rahimov', phone: '+998 98 123 34 56', courseId: 'course-english-a2', group: 'English A2-01', date: '2025-11-11', comment: 'Needs evening group.', status: 'processing' },
    { id: 'app-3', studentName: 'Nelya Omonova', phone: '+998 90 200 44 77', courseId: 'course-marketing', group: 'Marketing Essentials', date: '2025-11-12', comment: 'Working professional looking for flexible schedule.', status: 'contacted' }
  ];

  const notifications = [
    { id: 'n-1', title: 'New application', detail: 'Amina Sodikova applied to Frontend Bootcamp.', date: '2025-11-12' },
    { id: 'n-2', title: 'Homework added', detail: 'A new assignment was assigned to the English A2 group.', date: '2025-11-13' },
    { id: 'n-3', title: 'Payment pending', detail: 'Student account has an outstanding payment.', date: '2025-11-14' }
  ];

  const finance = [
    { id: 'f-1', type: 'Income', amount: 16000000, category: 'Course fees', date: '2025-11-01' },
    { id: 'f-2', type: 'Expense', amount: 4800000, category: 'Teacher salaries', date: '2025-11-02' },
    { id: 'f-3', type: 'Income', amount: 21000000, category: 'Courses', date: '2025-11-03' }
  ];

  const actions = [
    { id: 'a-1', title: 'New application received', time: '2 hours ago' },
    { id: 'a-2', title: 'Teacher schedule updated', time: '4 hours ago' },
    { id: 'a-3', title: 'Monthly finance summary published', time: '1 day ago' }
  ];

  const users = [
    { id: 'user-superadmin', name: 'Super Admin', email: 'superadmin@learnspace.uz', password: 'Super123', role: 'superadmin', active: true },
    { id: 'user-admin', name: 'Administrator', email: 'admin@learnspace.uz', password: 'Admin123', role: 'admin', active: true },
    { id: 'user-teacher', name: 'Teacher', email: 'teacher@learnspace.uz', password: 'Teacher123', role: 'teacher', active: true },
    { id: 'user-accountant', name: 'Accountant', email: 'accountant@learnspace.uz', password: 'Acc123', role: 'accountant', active: true },
    { id: 'user-student', name: 'Student', email: 'student@learnspace.uz', password: 'Student123', role: 'student', active: true }
  ];

  return { ...state, teachers: teacherList, students, courses, groups, schedule, assignments, tests, attendance, payments, applications, notifications, finance, actions, users };
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  if (window.indexedDB) {
    const request = window.indexedDB.open('LearnSpaceDB', 1);
    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      if (!db.objectStoreNames.contains('appState')) {
        db.createObjectStore('appState', { keyPath: 'id' });
      }
    };
    request.onsuccess = () => {
      const db = request.result;
      const tx = db.transaction('appState', 'readwrite');
      const store = tx.objectStore('appState');
      store.put({ id: 'main', data: JSON.parse(JSON.stringify(state)) });
    };
  }
}

function loadState() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    const parsed = JSON.parse(saved);
    Object.assign(state, parsed);
    const seeded = buildDemoData();
    let migrated = false;
    state.users ||= [];
    for (const user of seeded.users) {
      if (!state.users.some((item) => item.id === user.id)) {
        state.users.push(user);
        migrated = true;
      }
    }
    state.courses ||= [];
    for (const course of seeded.courses) {
      const existing = state.courses.find((item) => item.id === course.id);
      if (!existing) {
        state.courses.push(course);
        migrated = true;
      } else if (existing.price < 10000 && course.price >= 10000) {
        existing.price = course.price;
        migrated = true;
      }
      if (existing?.id === 'course-university' && (!existing.image || existing.image.includes('photo-1523050854058'))) {
        existing.image = course.image;
        migrated = true;
      }
    }

    state.tests ||= [];
    for (const defaultTest of seeded.tests) {
      const existingTest = state.tests.find((item) => item.id === defaultTest.id);
      if (!existingTest) {
        state.tests.push(defaultTest);
        migrated = true;
        continue;
      }

      for (const [index, defaultQuestion] of defaultTest.questions.entries()) {
        const existingQuestion = existingTest.questions?.[index];
        if (existingQuestion && !existingQuestion.explanation) {
          existingQuestion.explanation = defaultQuestion.explanation;
          migrated = true;
        }
      }
    }

    for (const student of state.students || []) {
      for (const [index, result] of (student.testResults || []).entries()) {
        if (!result.id) {
          result.id = `attempt-${student.id}-${index}`;
          migrated = true;
        }
      }
    }

    for (const [collectionName, defaults] of [['payments', seeded.payments], ['finance', seeded.finance]]) {
      const collection = state[collectionName] || [];
      for (const record of defaults) {
        const existing = collection.find((item) => item.id === record.id);
        if (existing && existing.amount < 10000 && record.amount >= 10000) {
          existing.amount = record.amount;
          migrated = true;
        }
      }
    }

    for (const student of seeded.students) {
      const existing = state.students?.find((item) => item.id === student.id);
      if (existing && existing.debt > 0 && existing.debt < 10000) {
        existing.debt = student.debt;
        migrated = true;
      }
    }

    if (migrated) saveState();
    return;
  }

  const seeded = buildDemoData();
  Object.assign(state, seeded);
  saveState();
}

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2200);
}

function routeTo(page, extra = '') {
  state.currentPage = page;
  if (extra) {
    const url = new URL(window.location.href);
    url.searchParams.set('view', extra);
    window.history.pushState({}, '', url);
  } else {
    window.history.pushState({}, '', `${window.location.pathname}#${page}`);
  }
  render();
}

function navigatePublicPage(page) {
  const url = new URL(window.location.href);
  url.searchParams.delete('course');
  url.hash = page;
  state.showUserMenu = false;
  state.currentPage = page === 'courses' ? 'courses' : 'home';
  window.history.pushState({}, '', url);
  render();
  if (page === 'contact') {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  } else {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
}

function getRoleHomePage(role) {
  const pages = {
    student: 'student-dashboard',
    teacher: 'teacher-dashboard',
    accountant: 'accounting',
    admin: 'dashboard',
    superadmin: 'dashboard'
  };
  return pages[role] || 'home';
}

function parseRoleRoute() {
  const params = new URLSearchParams(window.location.search);
  return params.get('role');
}

function ensureAccess(role) {
  const session = state.session;
  if (!session || session.role !== role) {
    state.currentPage = 'home';
    render();
    return false;
  }
  return true;
}

function isAllowedForView(page) {
  if (['home', 'courses', 'course-detail', 'login'].includes(page)) return true;
  const allowed = {
    superadmin: ['dashboard', 'students', 'teachers', 'courses', 'groups', 'schedule', 'attendance', 'homework', 'finance', 'applications', 'notifications', 'settings'],
    admin: ['dashboard', 'students', 'teachers', 'courses', 'groups', 'schedule', 'attendance', 'homework', 'finance', 'applications', 'notifications', 'settings'],
    teacher: ['teacher-dashboard', 'teacher-groups', 'teacher-schedule', 'teacher-attendance', 'teacher-homework', 'teacher-tests', 'teacher-results'],
    accountant: ['accounting', 'payments', 'debts', 'reports'],
    student: ['student-dashboard', 'student-courses', 'student-schedule', 'student-homework', 'student-tests', 'student-attendance', 'student-finance', 'student-profile']
  };
  if (!state.session) return false;
  const role = state.session.role;
  return allowed[role]?.includes(page) || false;
}

function setLanguage(lang) {
  state.language = lang === 'uzl' ? 'uzl' : DEFAULT_LANG;
  localStorage.setItem('learnspace-language', state.language);
  document.documentElement.lang = state.language === 'uzl' ? 'uz' : 'ru';
  render();
}

function getStudentById(studentId) {
  return state.students.find((student) => student.id === studentId);
}

function getTeacherById(teacherId) {
  return state.teachers.find((teacher) => teacher.id === teacherId);
}

function getCourseById(courseId) {
  return state.courses.find((course) => course.id === courseId);
}

function getGroupById(groupId) {
  return state.groups.find((group) => group.id === groupId);
}

function getFilteredCourses() {
  const filters = state.catalogFilters;
  let courses = [...state.courses];

  if (filters.search) {
    const text = filters.search.toLowerCase();
    courses = courses.filter((course) => {
      const title = localizedCourseTitle(course) || '';
      const desc = course.description?.[state.language] || course.description?.ru || '';
      return title.toLowerCase().includes(text) || desc.toLowerCase().includes(text);
    });
  }

  if (filters.category !== 'all') {
    courses = courses.filter((course) => {
      return localizedCategory(course) === filters.category;
    });
  }

  if (filters.price !== 'all') {
    const [min, max] = filters.price.split('-').map(Number);
    courses = courses.filter((course) => {
      if (Number.isNaN(min) && Number.isNaN(max)) return true;
      if (Number.isNaN(min)) return course.price <= max;
      if (Number.isNaN(max)) return course.price >= min;
      return course.price >= min && course.price <= max;
    });
  }

  if (filters.level !== 'all') {
    courses = courses.filter((course) => course.level === filters.level);
  }

  if (filters.sort === 'low') courses.sort((a, b) => a.price - b.price);
  if (filters.sort === 'high') courses.sort((a, b) => b.price - a.price);
  if (filters.sort === 'name') courses.sort((a, b) => localizedCourseTitle(a).localeCompare(localizedCourseTitle(b)));

  return courses;
}

function renderStars(rating = 5) {
  return Array.from({ length: 5 }, (_, index) => `<span class="${index < rating ? 'filled-star' : 'empty-star'}">★</span>`).join('');
}

function createHeader() {
  const session = state.session;
  const account = session
    ? state.users.find((user) => user.id === session.userId)
    : null;
  const accountName = session?.role === 'student'
    ? getStudentById(session.studentId)?.name || account?.name
    : session?.role === 'teacher'
      ? state.teachers.find((teacher) => teacher.id === session.teacherId)?.name || account?.name
      : account?.name;
  const roleLabels = {
    student: state.language === 'ru' ? 'Ученик' : 'O‘quvchi',
    teacher: state.language === 'ru' ? 'Преподаватель' : 'O‘qituvchi',
    accountant: state.language === 'ru' ? 'Бухгалтер' : 'Hisobchi',
    admin: state.language === 'ru' ? 'Администратор' : 'Administrator',
    superadmin: state.language === 'ru' ? 'Суперадминистратор' : 'Super administrator'
  };
  return `
    <header class="topbar">
      <div class="container topbar-inner">
        <div class="brand">
          <div class="logo-mark">L</div>
          <span>${getText('brand')}</span>
        </div>
        <nav class="nav-links">
          <a href="#home" class="${state.currentPage === 'home' ? 'active' : ''}" data-action="view-home">${getText('home')}</a>
          <a href="#courses" class="${state.currentPage === 'courses' ? 'active' : ''}" data-action="view-courses">${getText('courses')}</a>
          <a href="#contact" data-action="view-contact">${getText('contact')}</a>
          ${!session ? `<a class="nav-demo-link" href="#demo" data-action="open-demo-access">${getText('login')}</a>` : ''}
        </nav>
        <div class="header-actions">
          <div class="language-switch" role="group" aria-label="${state.language === 'ru' ? 'Язык сайта' : 'Sayt tili'}">
            <button type="button" class="${state.language === 'ru' ? 'active' : ''}" data-action="change-language" data-language="ru" aria-pressed="${state.language === 'ru'}">RU</button>
            <span aria-hidden="true"></span>
            <button type="button" class="${state.language === 'uzl' ? 'active' : ''}" data-action="change-language" data-language="uzl" aria-pressed="${state.language === 'uzl'}">UZ</button>
          </div>
          <div class="user-menu-wrap">
            <button type="button" class="user-menu-trigger ${session ? 'signed-in' : ''}" data-action="${session ? 'toggle-user-menu' : 'open-demo-access'}" aria-label="${session ? (state.language === 'ru' ? 'Меню аккаунта' : 'Hisob menyusi') : getText('login')}" aria-expanded="${session ? Boolean(state.showUserMenu) : false}" title="${session ? accountName || '' : getText('login')}">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="8" r="3.5"></circle>
                <path d="M5.5 20c.7-3.5 3-5.3 6.5-5.3s5.8 1.8 6.5 5.3"></path>
              </svg>
            </button>
            ${session && state.showUserMenu ? `<div class="user-menu-panel" role="menu"><div class="user-menu-identity"><strong>${escapeHtml(accountName || account?.email || 'LearnSpace')}</strong><span>${roleLabels[session.role] || session.role}</span></div><button type="button" data-action="view-role-panel" role="menuitem">${state.language === 'ru' ? 'Открыть кабинет' : 'Kabinetni ochish'}</button><button type="button" class="user-menu-logout" data-action="logout" role="menuitem">${getText('logout')}</button></div>` : ''}
          </div>
          <button class="mobile-menu secondary-btn" data-action="toggle-mobile-nav">${state.language === 'ru' ? 'Меню' : 'Menyu'}</button>
        </div>
      </div>
    </header>
  `;
}

function createFooter() {
  return `
    <footer>
      <div class="container footer-grid">
        <div>
          <div class="brand">
            <div class="logo-mark">L</div>
            <span>${getText('brand')}</span>
          </div>
          <p class="large-copy">${getSiteText('footerText')}</p>
        </div>
        <div class="footer-links">
          <a href="#home" data-action="view-home">${getText('home')}</a>
          <a href="#courses" data-action="view-courses">${getText('courses')}</a>
          <a href="#contact" data-action="view-contact">${getText('contact')}</a>
          <a href="#demo" data-action="open-demo-access">${getSiteText('freeConsult')}</a>
        </div>
      </div>
      <div class="container footer-bottom"><span>© ${new Date().getFullYear()} LearnSpace Academy</span><span>${state.language === 'ru' ? 'Ташкент, Узбекистан' : 'Toshkent, O‘zbekiston'}</span></div>
    </footer>
  `;
}

function renderHomePage() {
  const featuredIds = ['course-python', 'course-data-analytics', 'course-uiux', 'course-mobile', 'course-cybersecurity', 'course-product', 'course-university'];
  const featuredCourses = featuredIds.map(getCourseById).filter(Boolean);
  const teacherCards = state.teachers.slice(0, 4);

  return `
    <main class="page">
      <div class="container">
        <section class="hero">
          <div class="hero-grid">
            <div>
              <span class="eyebrow"><span class="status-dot"></span>${getSiteText('academy')}</span>
              <h1>${getSiteText('heroTitle')}</h1>
              <p>${getSiteText('heroText')}</p>
              <div class="cta-row">
                <button class="primary-btn" data-action="view-courses">${getSiteText('heroCta')} <span aria-hidden="true">↗</span></button>
                <button class="text-btn" data-action="view-contact">${getSiteText('freeConsult')} <span aria-hidden="true">→</span></button>
              </div>
              <div class="hero-proof"><span class="proof-icon">✓</span>${getSiteText('heroProof')}</div>
            </div>
            <div class="hero-visual">
              <div class="hero-caption"><span>${getSiteText('heroNote')}</span></div>
              <div class="hero-badge">
                <strong>01</strong>
                <div>${state.language === 'ru' ? 'проект — первый шаг к профессии' : 'loyiha — kasb sari ilk qadam'}</div>
              </div>
            </div>
          </div>
        </section>

        <section class="numbers-strip" aria-label="LearnSpace">
          <div><strong>${state.students.length}</strong><span>${getSiteText('studentsLabel')}</span></div>
          <div><strong>${state.courses.length}</strong><span>${getSiteText('programsLabel')}</span></div>
          <div><strong>${state.teachers.length}</strong><span>${getSiteText('mentorsLabel')}</span></div>
          <div><strong>${state.groups.length}</strong><span>${getSiteText('outcomesLabel')}</span></div>
        </section>

        <section class="section">
          <div class="section-header section-heading-row">
            <div><span class="section-kicker">${getSiteText('coursesEyebrow')}</span><h2>${getSiteText('coursesTitle')}</h2><p>${getSiteText('coursesText')}</p></div>
            <button class="text-btn" data-action="view-courses">${getSiteText('allCourses')} <span aria-hidden="true">→</span></button>
          </div>
          <div class="course-grid">
            ${featuredCourses.map((course) => `
              <article class="card course-card">
                <div class="thumb" style="background-image:url('${course.image}')"></div>
                <div class="course-body">
                  <div class="meta">
                    <span class="meta-badge">${localizedCategory(course)}</span>
                    <span class="meta-badge">${localizedLevel(course.level)}</span>
                  </div>
                  <h3>${localizedCourseTitle(course)}</h3>
                  <p>${course.description?.[state.language] || course.description?.ru}</p>
                  <div class="card-footer">
                    <span class="price"><small>${getSiteText('fromPrice')}</small> ${formatMoney(course.price)}</span>
                    <button class="course-link" data-action="view-course" data-id="${course.id}" aria-label="${getText('viewCourse')}">↗</button>
                  </div>
                </div>
              </article>
            `).join('')}
          </div>
        </section>

        <section class="section why-section">
          <div class="why-copy"><span class="section-kicker">${getSiteText('whyEyebrow')}</span><h2>${getSiteText('whyTitle')}</h2><p>${getSiteText('whyText')}</p><button class="primary-btn" data-action="view-courses">${getSiteText('heroCta')} <span aria-hidden="true">↗</span></button></div>
          <div class="feature-grid feature-grid-two">
            <article class="feature-card">
              <div class="feature-icon">01</div>
              <h3>${getSiteText('feature1Title')}</h3>
              <p>${getSiteText('feature1Text')}</p>
            </article>
            <article class="feature-card">
              <div class="feature-icon">02</div>
              <h3>${getSiteText('feature2Title')}</h3>
              <p>${getSiteText('feature2Text')}</p>
            </article>
            <article class="feature-card">
              <div class="feature-icon">03</div>
              <h3>${getSiteText('feature3Title')}</h3>
              <p>${getSiteText('feature3Text')}</p>
            </article>
            <article class="feature-card">
              <div class="feature-icon">04</div>
              <h3>${getSiteText('feature4Title')}</h3>
              <p>${getSiteText('feature4Text')}</p>
            </article>
          </div>
        </section>

        <section class="section">
          <div class="section-header"><span class="section-kicker">${getSiteText('teachersEyebrow')}</span><h2>${getSiteText('teachersTitle')}</h2></div>
          <div class="teacher-grid">
            ${teacherCards.map((teacher) => `
              <article class="teacher-card">
                <div class="teacher-avatar" style="background-image:url('${teacher.photo}')"></div>
                <h3>${teacher.name}</h3>
                <p>${localizedSpecialty(teacher.specialty)}</p>
                <span class="teacher-experience">${localizedExperience(teacher.experience)}</span>
              </article>
            `).join('')}
          </div>
        </section>

        <section class="section steps-section">
          <div class="section-header"><span class="section-kicker">${state.language === 'ru' ? 'ПРОСТО НАЧАТЬ' : 'BOSHLASH OSON'}</span><h2>${getSiteText('stepsTitle')}</h2></div>
          <div class="steps-grid">
            ${[1, 2, 3].map((step) => `<article class="step-card"><span>0${step}</span><h3>${getSiteText(`step${step}Title`)}</h3><p>${getSiteText(`step${step}Text`)}</p></article>`).join('')}
          </div>
        </section>

        <section class="section reviews-section">
          <div class="section-header"><span class="section-kicker">${getSiteText('reviewsEyebrow')}</span><h2>${getSiteText('reviewsTitle')}</h2></div>
          <div class="feature-grid feature-grid-three">
            ${[
              { name: 'Gulnora A.', course: state.language === 'ru' ? 'Frontend-разработка' : 'Frontend dasturlash', text: getSiteText('review1') },
              { name: 'Bekzod R.', course: state.language === 'ru' ? 'Backend-разработка' : 'Backend dasturlash', text: getSiteText('review2') },
              { name: 'Dilnoza M.', course: 'IELTS', text: getSiteText('review3') }
            ].map((review) => `
              <article class="review-card">
                <div class="review-stars" aria-label="5 ${state.language === 'ru' ? 'из 5' : 'dan 5'}">${renderStars(5)}</div>
                <p>${review.text}</p>
                <div class="review-author"><span class="review-avatar">${review.name.slice(0, 1)}</span><div><strong>${review.name}</strong><small>${review.course}</small></div></div>
              </article>
            `).join('')}
          </div>
        </section>

        <section class="section">
          <div class="section-header"><span class="section-kicker">${getText('faq')}</span><h2>${getSiteText('faqTitle')}</h2></div>
          <div class="faq-list">
            ${[1, 2, 3, 4].map((item) => `<details class="faq-item"><summary>${getSiteText(`faq${item}q`)}</summary><p>${getSiteText(`faq${item}a`)}</p></details>`).join('')}
          </div>
        </section>

        <section class="section" id="contact">
          <div class="contact-panel">
            <div class="contact-copy"><span class="section-kicker">${getText('contact')}</span><h2>${getSiteText('contactTitle')}</h2><p>${getSiteText('contactText')}</p><button class="primary-btn" data-action="view-courses">${getSiteText('contactAction')} <span aria-hidden="true">↗</span></button></div>
            <div class="contact-details">
              <div><span>${getSiteText('addressLabel')}</span><strong>${getText('address')}</strong></div>
              <div><span>${getSiteText('hoursLabel')}</span><strong>${getText('workHours')}</strong></div>
              <div><span>Email</span><strong>hello@learnspace.uz</strong></div>
              <div><span>${getText('phone')}</span><strong>+998 90 123 45 67</strong></div>
            </div>
            <div class="info-card">
              <iframe title="${getText('map')}" src="https://www.google.com/maps?q=Tashkent%20Uzbekistan&output=embed" loading="lazy"></iframe>
            </div>
          </div>
        </section>
      </div>
    </main>
  `;
}

function renderCourseCatalog() {
  const categories = ['all', ...new Set(state.courses.map(localizedCategory))];
  const filteredCourses = getFilteredCourses();

  return `
    <main class="page">
      <div class="container">
        <section class="section">
          <div class="section-header">
            <h2>${getText('catalog')}</h2>
          </div>
          <div class="card" style="padding:18px;">
            <div class="toolbar">
              <div class="filter-panel">
                <input class="input" value="${state.catalogFilters.search}" data-action="catalog-search" placeholder="${getText('courseSearch')}">
                <select class="select" data-action="catalog-category">
                  <option value="all">${getText('allCategories')}</option>
                  ${categories.filter((item) => item !== 'all').map((category) => `<option value="${category}" ${state.catalogFilters.category === category ? 'selected' : ''}>${category}</option>`).join('')}
                </select>
                <select class="select" data-action="catalog-price">
                  <option value="all">${getSiteText('filterPrice')}</option>
                  <option value="0-3000000" ${state.catalogFilters.price === '0-3000000' ? 'selected' : ''}>${state.language === 'ru' ? 'до 3 млн сум' : '3 mln so‘mgacha'}</option>
                  <option value="3000001-5000000" ${state.catalogFilters.price === '3000001-5000000' ? 'selected' : ''}>${state.language === 'ru' ? '3–5 млн сум' : '3–5 mln so‘m'}</option>
                  <option value="5000001-15000000" ${state.catalogFilters.price === '5000001-15000000' ? 'selected' : ''}>${state.language === 'ru' ? 'от 5 млн сум' : '5 mln so‘mdan'}</option>
                </select>
                <select class="select" data-action="catalog-level">
                  <option value="all">${getSiteText('filterLevel')}</option>
                  <option value="Beginner" ${state.catalogFilters.level === 'Beginner' ? 'selected' : ''}>${getSiteText('beginner')}</option>
                  <option value="A1-A2" ${state.catalogFilters.level === 'A1-A2' ? 'selected' : ''}>A1-A2</option>
                  <option value="A2-B1" ${state.catalogFilters.level === 'A2-B1' ? 'selected' : ''}>A2-B1</option>
                  <option value="B1-B2" ${state.catalogFilters.level === 'B1-B2' ? 'selected' : ''}>B1-B2</option>
                  <option value="Intermediate" ${state.catalogFilters.level === 'Intermediate' ? 'selected' : ''}>${getSiteText('intermediate')}</option>
                  <option value="B2" ${state.catalogFilters.level === 'B2' ? 'selected' : ''}>B2</option>
                </select>
                <select class="select" data-action="catalog-sort">
                  <option value="popular" ${state.catalogFilters.sort === 'popular' ? 'selected' : ''}>${getSiteText('filterSort')}</option>
                  <option value="low" ${state.catalogFilters.sort === 'low' ? 'selected' : ''}>${getSiteText('priceLow')}</option>
                  <option value="high" ${state.catalogFilters.sort === 'high' ? 'selected' : ''}>${getSiteText('priceHigh')}</option>
                  <option value="name" ${state.catalogFilters.sort === 'name' ? 'selected' : ''}>${getSiteText('nameSort')}</option>
                </select>
              </div>
            </div>
          </div>
        </section>

        <section class="section">
          <div class="course-grid">
            ${filteredCourses.map((course) => `
              <article class="card course-card">
                <div class="thumb" style="background-image:url('${course.image}')"></div>
                <div class="course-body">
                  <div class="meta">
                    <span class="meta-badge">${localizedCategory(course)}</span>
                    <span class="meta-badge">${course.level}</span>
                  </div>
                  <h3>${localizedCourseTitle(course)}</h3>
                  <p>${course.description?.[state.language] || course.description?.ru}</p>
                  <div class="meta">
                    <span class="meta-badge">${course.sessions} ${getSiteText('lessonUnit')}</span>
                    <span class="meta-badge">${state.language === 'ru' ? `${course.seats} мест` : `${course.seats} ta joy`}</span>
                  </div>
                  <div class="card-footer">
                    <span class="price">${formatMoney(course.price)}</span>
                    <button class="primary-btn" data-action="view-course" data-id="${course.id}">${getText('viewCourse')}</button>
                  </div>
                </div>
              </article>
            `).join('') || `<div class="empty-state">${state.language === 'ru' ? 'По выбранным фильтрам курсы не найдены.' : 'Tanlangan filtrlarga mos kurs topilmadi.'}</div>`}
          </div>
        </section>
      </div>
    </main>
  `;
}

function getCourseRoadmap(courseId) {
  const isUzbek = state.language === 'uzl';
  const roadmaps = {
    english: {
      ru: [
        ['Разговорная практика', 'Повседневные диалоги, произношение и уверенность в речи.'],
        ['Грамматика в контексте', 'Времена и конструкции на примерах из реальной жизни.'],
        ['Словарный запас', 'Лексика для учёбы, работы и путешествий.'],
        ['Итоговый проект', 'Короткая презентация и план самостоятельного развития.']
      ],
      uzl: [
        ['Suhbat amaliyoti', 'Kundalik suhbatlar, talaffuz va erkin gapirish.'],
        ['Kontekstdagi grammatika', 'Zamonlar va tuzilmalarni hayotiy misollarda o‘rganish.'],
        ['Lug‘at boyligi', 'O‘qish, ish va sayohat uchun kerakli so‘zlar.'],
        ['Yakuniy loyiha', 'Qisqa taqdimot va mustaqil rivojlanish rejasi.']
      ]
    },
    ielts: {
      ru: [
        ['Диагностика уровня', 'Определяем текущий балл и составляем индивидуальный учебный план.'],
        ['Reading и Listening', 'Стратегии работы с текстом, тайминг и разбор типовых заданий.'],
        ['Writing и Speaking', 'Структура эссе, критерии оценки и практика интервью.'],
        ['Пробный экзамен', 'Полный mock test с разбором ошибок и рекомендациями.']
      ],
      uzl: [
        ['Darajani aniqlash', 'Hozirgi natijani baholab, o‘quv rejasini tuzamiz.'],
        ['Reading va Listening', 'Matn bilan ishlash, vaqtni boshqarish va topshiriqlar tahlili.'],
        ['Writing va Speaking', 'Esse tuzilishi, baholash mezonlari va suhbat amaliyoti.'],
        ['Sinov imtihoni', 'To‘liq mock test, xatolar tahlili va tavsiyalar.']
      ]
    },
    math: {
      ru: [
        ['Проверка базы', 'Находим пробелы и выстраиваем последовательный план занятий.'],
        ['Алгебра и геометрия', 'Разбираем ключевые темы и решаем задачи разного уровня.'],
        ['Подготовка к экзамену', 'Учимся распределять время и уверенно оформлять решения.'],
        ['Контроль прогресса', 'Регулярные мини-тесты и рекомендации по темам для повторения.']
      ],
      uzl: [
        ['Bilimlarni tekshirish', 'Bo‘shliqlarni aniqlab, bosqichma-bosqich reja tuzamiz.'],
        ['Algebra va geometriya', 'Muhim mavzularni o‘rganib, turli darajadagi masalalarni yechamiz.'],
        ['Imtihonga tayyorgarlik', 'Vaqtni taqsimlash va yechimni to‘g‘ri yozishni mashq qilamiz.'],
        ['Natijani kuzatish', 'Mini-testlar va takrorlash uchun mavzular bo‘yicha tavsiyalar.']
      ]
    },
    design: {
      ru: [
        ['Композиция и цвет', 'Основы визуальной иерархии, сетки и работы с цветом.'],
        ['Типографика', 'Подбор шрифтов и создание понятных макетов.'],
        ['Инструменты дизайнера', 'Работа в Figma и подготовка материалов к передаче.'],
        ['Портфолио-проект', 'Создание айдентики и презентация дизайн-решения.']
      ],
      uzl: [
        ['Kompozitsiya va rang', 'Vizual iyerarxiya, to‘r va rang bilan ishlash asoslari.'],
        ['Tipografika', 'Shrift tanlash va tushunarli maketlar yaratish.'],
        ['Dizayner vositalari', 'Figma’da ishlash va materiallarni topshirishga tayyorlash.'],
        ['Portfolio loyihasi', 'Brend uslubini yaratish va dizayn yechimini taqdim etish.']
      ]
    },
    marketing: {
      ru: [
        ['Аудитория и позиционирование', 'Определяем клиента, ценность продукта и цели продвижения.'],
        ['Контент и социальные сети', 'Собираем контент-план и учимся работать с форматами.'],
        ['Реклама и аналитика', 'Разбираем рекламные кампании и основные метрики.'],
        ['План продвижения', 'Готовим стратегию для реального или учебного проекта.']
      ],
      uzl: [
        ['Auditoriya va pozitsiyalash', 'Mijoz, mahsulot qiymati va reklama maqsadlarini aniqlaymiz.'],
        ['Kontent va ijtimoiy tarmoqlar', 'Kontent reja tuzib, turli formatlar bilan ishlaymiz.'],
        ['Reklama va tahlil', 'Reklama kampaniyalari va asosiy ko‘rsatkichlarni o‘rganamiz.'],
        ['Rivojlantirish rejasi', 'Haqiqiy yoki o‘quv loyihasi uchun strategiya tayyorlaymiz.']
      ]
    },
    university: {
      ru: [
        ['План поступления', 'Составляем список требований и индивидуальный календарь подготовки.'],
        ['Академический английский', 'Практикуем чтение, письмо и работу с академической лексикой.'],
        ['Экзаменационные задания', 'Разбираем типовые форматы и стратегию выполнения.'],
        ['Подача документов', 'Готовим эссе и репетируем интервью с обратной связью.']
      ],
      uzl: [
        ['O‘qishga kirish rejasi', 'Talablar ro‘yxati va individual tayyorgarlik jadvalini tuzamiz.'],
        ['Akademik ingliz tili', 'O‘qish, yozish va akademik lug‘at bilan ishlaymiz.'],
        ['Imtihon topshiriqlari', 'Topshiriq formatlari va bajarish strategiyasini ko‘rib chiqamiz.'],
        ['Hujjat topshirish', 'Esse yozib, fikr-mulohaza bilan suhbatga tayyorlanamiz.']
      ]
    },
    development: {
      ru: [
        ['Основы и инструменты', 'Настраиваем рабочую среду и разбираем базовые принципы направления.'],
        ['Ключевые технологии', 'Изучаем инструменты курса на практических небольших задачах.'],
        ['Работа над проектом', 'Соединяем навыки в командной или индивидуальной работе.'],
        ['Портфолио и защита', 'Оформляем результат, получаем обратную связь и план следующих шагов.']
      ],
      uzl: [
        ['Asoslar va vositalar', 'Ish muhitini sozlab, yo‘nalishning asosiy tamoyillarini o‘rganamiz.'],
        ['Muhim texnologiyalar', 'Kurs vositalarini kichik amaliy vazifalarda o‘zlashtiramiz.'],
        ['Loyiha ustida ishlash', 'Ko‘nikmalarni jamoaviy yoki mustaqil ishda birlashtiramiz.'],
        ['Portfolio va taqdimot', 'Natijani rasmiylashtirib, fikr va keyingi qadamlar rejasini olamiz.']
      ]
    }
  };
  const key = courseId.includes('ielts') ? 'ielts'
    : courseId.includes('english') ? 'english'
      : courseId.includes('math') ? 'math'
        : courseId.includes('design') || courseId.includes('photo') ? 'design'
          : courseId.includes('marketing') ? 'marketing'
            : courseId.includes('university') ? 'university'
              : 'development';
  return roadmaps[key][isUzbek ? 'uzl' : 'ru'];
}

function renderCourseDetail(courseId) {
  const course = getCourseById(courseId);
  if (!course) return renderCourseCatalog();
  const teacher = getTeacherById(course.teacherId);
  const groups = state.groups.filter((group) => group.courseId === course.id && group.status === 'active');
  const roadmap = getCourseRoadmap(course.id);
  const isUzbek = state.language === 'uzl';

  return `
    <main class="page course-page">
      <div class="container">
        <nav class="breadcrumbs" aria-label="${isUzbek ? 'Sahifa yo‘li' : 'Навигация'}">
          <button data-action="view-courses">${getText('courses')}</button><span> / </span><strong>${localizedCourseTitle(course)}</strong>
        </nav>

        <section class="course-detail-hero">
          <div class="course-detail-copy">
            <div class="meta">
              <span class="meta-badge">${course.category?.[state.language] || course.category?.ru || getSiteText('categoryOther')}</span>
              <span class="meta-badge">${localizedLevel(course.level)}</span>
            </div>
            <h1>${localizedCourseTitle(course)}</h1>
            <p>${course.description?.[state.language] || course.description?.ru}</p>
            <div class="course-facts">
              <span><strong>${localizedDuration(course.duration)}</strong>${isUzbek ? 'davomiyligi' : 'длительность'}</span>
              <span><strong>${course.sessions}</strong>${getSiteText('lessonUnit')}</span>
              <span><strong>${groups.length ? groups.length : '—'}</strong>${isUzbek ? 'faol guruh' : 'активные группы'}</span>
            </div>
            <button class="primary-btn" data-action="enroll-scroll">${isUzbek ? 'Kursga ariza qoldirish' : 'Оставить заявку на курс'} <span aria-hidden="true">↗</span></button>
            <div class="course-note">${isUzbek ? 'Arizadan so‘ng menejer siz bilan bog‘lanadi.' : 'После заявки менеджер свяжется с вами и ответит на вопросы.'}</div>
          </div>
          <div class="course-detail-image" style="background-image:url('${course.image}')">
            <span class="image-label">${isUzbek ? 'Amaliy ta’lim' : 'Практическое обучение'}</span>
          </div>
        </section>

        <div class="course-detail-layout">
          <div class="course-detail-main">
            <section class="course-content-block">
              <span class="section-kicker">${isUzbek ? 'NIMALARNI O‘RGANASIZ' : 'ЧЕМУ ВЫ НАУЧИТЕСЬ'}</span>
              <h2>${isUzbek ? 'Bilimni amaliy ko‘nikmaga aylantiring' : 'Превратите знания в практические навыки'}</h2>
              <p>${isUzbek ? 'Har bir bosqichda kichik vazifalarni bajaring, mentor fikrini oling va yakunda mustaqil loyiha yarating.' : 'На каждом этапе выполняйте практические задания, получайте обратную связь наставника и завершите курс собственным проектом.'}</p>
              <div class="learning-points">
                ${roadmap.map(([title]) => `<div><span class="check-mark">✓</span><strong>${title}</strong></div>`).join('')}
              </div>
            </section>

            <section class="course-content-block roadmap-block">
              <span class="section-kicker">${isUzbek ? 'O‘QUV DASTURI' : 'ПРОГРАММА ОБУЧЕНИЯ'}</span>
              <h2>${isUzbek ? 'Bosqichma-bosqich, natijaga qarab' : 'Последовательно и с понятным результатом'}</h2>
              <div class="roadmap-list">
                ${roadmap.map(([title, description], index) => `
                  <article class="roadmap-item">
                    <span class="roadmap-number">0${index + 1}</span>
                    <div><h3>${title}</h3><p>${description}</p></div>
                    <span class="roadmap-arrow" aria-hidden="true">↘</span>
                  </article>
                `).join('')}
              </div>
            </section>

            <section class="course-content-block mentor-block">
              <span class="section-kicker">${isUzbek ? 'MENTORING' : 'НАСТАВНИЧЕСТВО'}</span>
              <div class="mentor-profile">
                <div class="teacher-avatar" style="background-image:url('${teacher?.photo || ''}')"></div>
                <div><h2>${teacher?.name || (isUzbek ? 'Kurs mentori' : 'Наставник курса')}</h2><p>${localizedSpecialty(teacher?.specialty || '')}</p><span>${localizedExperience(teacher?.experience || '')}</span></div>
              </div>
              <p class="mentor-description">${isUzbek ? 'Mentor sizning ishlaringizni ko‘rib chiqadi, savollarga javob beradi va keyingi rivojlanish yo‘lini tavsiya qiladi.' : 'Наставник разбирает ваши работы, помогает разобраться в сложных темах и подсказывает, как двигаться дальше.'}</p>
            </section>
          </div>

          <aside class="enrollment-card" id="enrollment">
            <span class="section-kicker">${isUzbek ? 'KEYINGI GURUH' : 'БЛИЖАЙШИЙ НАБОР'}</span>
            <h2>${isUzbek ? 'Kursga yoziling' : 'Запишитесь на курс'}</h2>
            <p>${isUzbek ? 'Ariza qoldiring — menejer sizga jadval va boshlanish sanasini yuboradi.' : 'Оставьте заявку, и менеджер отправит расписание и дату старта.'}</p>
            <div class="enrollment-price">${formatMoney(course.price)}<small> / ${isUzbek ? 'kurs' : 'курс'}</small></div>
            <div class="enrollment-facts">
              <span>${isUzbek ? 'Davomiyligi' : 'Длительность'} <strong>${localizedDuration(course.duration)}</strong></span>
              <span>${isUzbek ? 'Mashg‘ulotlar' : 'Занятий'} <strong>${course.sessions}</strong></span>
              <span>${isUzbek ? 'Daraja' : 'Уровень'} <strong>${localizedLevel(course.level)}</strong></span>
            </div>
            <form id="course-enrollment-form" data-course-id="${course.id}">
              <div class="field">
                <label>${isUzbek ? 'Ism va familiya' : 'Имя и фамилия'}</label>
                <input class="input" name="fullName" autocomplete="name" required placeholder="${isUzbek ? 'Masalan, Madina Aliyeva' : 'Например, Мадина Алиева'}">
              </div>
              <div class="field">
                <label>${getText('phone')}</label>
                <input class="input" name="phone" type="tel" autocomplete="tel" required placeholder="+998 __ ___ __ __">
              </div>
              <div class="field">
                <label>${getText('email')}</label>
                <input class="input" type="email" name="email" autocomplete="email" placeholder="name@example.com">
              </div>
              <div class="field">
                <label>${isUzbek ? 'Qulay guruh' : 'Удобная группа'}</label>
                <select class="select" name="groupId">
                  <option value="">${getSiteText('courseNoGroups')}</option>
                  ${groups.map((group) => `<option value="${group.id}">${group.name} · ${group.schedule}</option>`).join('')}
                </select>
              </div>
              <input type="hidden" name="preferredLanguage" value="${isUzbek ? 'Uzbek Latin' : 'Russian'}">
              <button class="primary-btn enroll-submit" type="submit">${isUzbek ? 'Yuborish' : 'Отправить заявку'} <span aria-hidden="true">↗</span></button>
              <small class="form-privacy">${isUzbek ? 'Ma’lumotlaringiz faqat bog‘lanish uchun ishlatiladi.' : 'Данные нужны только для связи по вашей заявке.'}</small>
            </form>
          </aside>
        </div>
      </div>
    </main>
  `;
}

function renderDemoLoginModal() {
  const demoUsers = state.users;
  const roleCards = [
    { role: 'superadmin', label: 'Super Admin', email: 'superadmin@learnspace.uz', password: 'Super123' },
    { role: 'admin', label: 'Administrator', email: 'admin@learnspace.uz', password: 'Admin123' },
    { role: 'teacher', label: 'Teacher', email: 'teacher@learnspace.uz', password: 'Teacher123' },
    { role: 'accountant', label: 'Accountant', email: 'accountant@learnspace.uz', password: 'Acc123' },
    { role: 'student', label: 'Student', email: 'student@learnspace.uz', password: 'Student123' }
  ];

  return `
    <div class="modal ${state.showDemoModal ? '' : 'hidden'}" id="demo-access-modal">
      <div class="modal-card">
        <div class="modal-header">
          <h3>${getText('demoRoles')}</h3>
          <button data-action="close-demo-modal" class="icon-btn secondary-btn">×</button>
        </div>
        <div class="modal-body">
          <div class="role-grid">
            ${roleCards.map((item) => `
              <div class="role-card" data-action="select-demo-role" data-role="${item.role}">
                <h4>${item.label}</h4>
                <div class="role-meta">${item.email}</div>
                <div class="role-meta">${item.password}</div>
              </div>
            `).join('')}
          </div>
          <form id="demo-login-form" style="margin-top:18px;">
            <div class="form-grid">
              <div class="field">
                <label>${getText('role')}</label>
                <select class="select" name="role">
                  ${roleCards.map((item) => `<option value="${item.role}">${item.label}</option>`).join('')}
                </select>
              </div>
              <div class="field">
                <label>${getText('loginLabel')}</label>
                <input class="input" name="email" value="superadmin@learnspace.uz" required>
              </div>
              <div class="field">
                <label>${getText('passwordLabel')}</label>
                <input class="input" name="password" type="password" value="Super123" required>
              </div>
            </div>
            <div class="modal-footer">
              <button class="secondary-btn" type="button" data-action="close-demo-modal">${getText('cancel')}</button>
              <button class="primary-btn" type="submit">${getText('enterSystem')}</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  `;
}

function buildRoleSidebar(items) {
  const roleLabels = {
    student: getText('student'),
    teacher: getText('teacher'),
    accountant: state.language === 'ru' ? 'Бухгалтер' : 'Hisobchi',
    admin: getText('admin'),
    superadmin: state.language === 'ru' ? 'Суперадминистратор' : 'Super administrator'
  };
  return `
    <aside class="sidebar">
      <div class="sidebar-header">
        <div class="brand">
          <div class="logo-mark">L</div>
          <div>
            <strong>${getText('brand')}</strong>
            <div class="sidebar-role">${roleLabels[state.session?.role] || 'role'}</div>
          </div>
        </div>
      </div>
      <nav class="side-nav">
        ${items.map((item) => `<div class="side-link ${state.currentPage === item.key ? 'active' : ''}" data-action="switch-role-panel" data-panel="${item.key}">${item.label}</div>`).join('')}
      </nav>
    </aside>
  `;
}

function panelTable(headers, rows) {
  if (!rows.length) {
    return `<div class="empty-state">${state.language === 'ru' ? 'Пока нет данных.' : 'Hozircha ma’lumot yo‘q.'}</div>`;
  }
  return `<div class="table-wrap"><table><thead><tr>${headers.map((header) => `<th>${header}</th>`).join('')}</tr></thead><tbody>${rows.map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}

function panelTitle(ru, uz) {
  return state.language === 'ru' ? ru : uz;
}

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[character]);
}

function localizedTestExplanation(question) {
  const explanation = question.explanation;
  if (typeof explanation === 'string') return explanation;
  return explanation?.[state.language] || explanation?.ru || (state.language === 'ru'
    ? 'Разбор этого вопроса пока не добавлен.'
    : 'Bu savol uchun izoh hali qo‘shilmagan.');
}

function localizedSubmissionStatus(status) {
  const labels = {
    ru: { open: 'Новое', submitted: 'На проверке', checked: 'Проверено', pending: 'Ждёт проверки', reviewed: 'Проверено', completed: 'Завершён', 'not-required': 'Ошибок нет' },
    uzl: { open: 'Yangi', submitted: 'Tekshiruvda', checked: 'Tekshirildi', pending: 'Tekshiruv kutilmoqda', reviewed: 'Tekshirildi', completed: 'Yakunlandi', 'not-required': 'Xato yo‘q' }
  };
  return labels[state.language]?.[status] || status || '—';
}

function attendanceStudentRows(group) {
  return panelTable(
    [getText('student'), getText('status')],
    group.students.map((studentId) => {
      const student = getStudentById(studentId);
      return [
        student?.name || '—',
        `<select class="select" name="status_${studentId}"><option value="present">${getText('present')}</option><option value="absent">${getText('absent')}</option><option value="late">${getText('late')}</option></select>`
      ];
    })
  );
}

function renderStudentPanel() {
  const student = state.students.find((item) => item.id === state.session?.studentId) || state.students[0];
  const studentGroups = state.groups.filter((group) => group.students.includes(student.id));
  const lessons = state.schedule.filter((lesson) => studentGroups.some((group) => group.id === lesson.groupId));
  const assignments = state.assignments.filter((assignment) => studentGroups.some((group) => group.id === assignment.groupId));
  const attendanceRecords = state.attendance.filter((record) => record.studentId === student.id);
  const payments = state.payments.filter((payment) => payment.studentId === student.id);
  const studentTests = state.tests.filter((test) => studentGroups.some((group) => group.id === test.groupId));
  const activeTest = studentTests.find((test) => test.id === state.activeTestId);
  const latestTestResult = (student.testResults || []).find((result) => result.id === state.lastTestResultId);

  const panelItems = [
    { key: 'student-dashboard', label: getText('dashboard') },
    { key: 'student-courses', label: getText('myCourses') },
    { key: 'student-schedule', label: getText('schedule') },
    { key: 'student-homework', label: getText('homework') },
    { key: 'student-tests', label: getText('tests') },
    { key: 'student-attendance', label: getText('attendance') },
    { key: 'student-finance', label: getText('finance') },
    { key: 'student-profile', label: getText('profile') }
  ];

  const cards = [
    { label: getText('activeCourses'), value: studentGroups.length },
    { label: getText('upcomingLessons'), value: lessons.length },
    { label: getText('attendance'), value: '92%' },
    { label: getText('performance'), value: 'B+' }
  ];

  let pageContent = `
    <div class="section-header"><h2>${getText('dashboard')}</h2><p>${state.language === 'ru' ? `Здравствуйте, ${student.name}. Вот что происходит в вашем обучении.` : `Assalomu alaykum, ${student.name}. O‘qishingiz bo‘yicha ma’lumotlar.`}</p></div>
    <div class="kpi-row">${cards.map((item) => `<div class="kpi-box"><span>${item.label}</span><strong>${item.value}</strong></div>`).join('')}</div>
    <div class="summary-grid">
      <div class="mini-card"><h3>${getText('myCourses')}</h3>${studentGroups.map((group) => `<div class="list-item"><span>${group.name}</span><span class="status-chip">${state.language === 'ru' ? 'Активна' : 'Faol'}</span></div>`).join('') || '<p>No courses</p>'}</div>
      <div class="mini-card"><h3>${getText('notifications')}</h3>${state.notifications.slice(0, 3).map((notification) => `<div class="list-item"><span>${notification.title}</span><span>${notification.date}</span></div>`).join('')}</div>
      <div class="mini-card"><h3>${getText('homework')}</h3>${assignments.slice(0, 2).map((assignment) => `<div class="list-item"><span>${assignment.title}</span><span>${assignment.status}</span></div>`).join('')}</div>
      <div class="mini-card"><h3>${getText('payments')}</h3>${payments.slice(0, 2).map((payment) => `<div class="list-item"><span>${formatMoney(payment.amount)}</span><span>${payment.status}</span></div>`).join('')}</div>
    </div>`;

  if (state.currentPage === 'student-courses') {
    pageContent = `<div class="section-header"><h2>${getText('myCourses')}</h2></div>${panelTable([getText('courses'), getText('teacher'), getText('group'), getText('schedule'), getText('progress')], studentGroups.map((group) => {
      const course = getCourseById(group.courseId);
      return [localizedCourseTitle(course), getTeacherById(group.teacherId)?.name || '—', group.name, group.schedule, '35%'];
    }))}`;
  } else if (state.currentPage === 'student-schedule') {
    pageContent = `<div class="section-header"><h2>${getText('schedule')}</h2></div>${panelTable([state.language === 'ru' ? 'Занятие' : 'Dars', 'Дата', 'Время', getText('teacher'), getText('room'), getText('status')], lessons.map((lesson) => [lesson.title, lesson.date, `${lesson.startTime}–${lesson.endTime}`, getTeacherById(lesson.teacherId)?.name || '—', lesson.room, lesson.status]))}`;
  } else if (state.currentPage === 'student-homework') {
    pageContent = `<div class="section-header"><h2>${getText('homework')}</h2></div>${assignments.map((assignment) => {
      const submission = assignment.submissions?.[student.id];
      const status = submission?.status || assignment.status;
      const feedback = submission?.grade !== undefined
        ? `<div class="homework-feedback"><strong>${state.language === 'ru' ? `Оценка: ${submission.grade}/100` : `Baho: ${submission.grade}/100`}</strong><p>${escapeHtml(submission.comment || (state.language === 'ru' ? 'Преподаватель проверил вашу работу.' : 'O‘qituvchi ishingizni tekshirdi.'))}</p></div>`
        : submission
          ? `<p class="homework-pending">${state.language === 'ru' ? 'Ответ отправлен преподавателю и ожидает проверки.' : 'Javob o‘qituvchiga yuborildi va tekshiruvni kutmoqda.'}</p>`
          : '';
      return `<article class="card student-task-card"><div class="card-header space-between"><div><h3>${escapeHtml(assignment.title)}</h3><p>${escapeHtml(assignment.description)}</p></div><span class="status-chip">${localizedSubmissionStatus(status)}</span></div><p class="task-due">${state.language === 'ru' ? 'Срок сдачи' : 'Topshirish muddati'}: ${escapeHtml(assignment.dueDate)}</p>${submission ? `<div class="task-submission"><strong>${state.language === 'ru' ? 'Ваш ответ' : 'Javobingiz'}</strong><p>${escapeHtml(submission.answer)}</p></div>${feedback}` : `<form class="homework-submit-form" data-assignment-id="${escapeHtml(assignment.id)}"><textarea class="textarea" name="answer" required placeholder="${state.language === 'ru' ? 'Напишите ответ или ссылку на работу' : 'Javob yoki ish havolasini yozing'}"></textarea><button class="primary-btn" type="submit">${state.language === 'ru' ? 'Отправить на проверку' : 'Tekshirishga yuborish'}</button></form>`}</article>`;
    }).join('') || '<div class="empty-state">No homework</div>'}`;
  } else if (state.currentPage === 'student-tests') {
    pageContent = activeTest
      ? `<div class="section-header"><h2>${escapeHtml(activeTest.title)}</h2><p>${state.language === 'ru' ? `На выполнение: ${activeTest.minutes} минут` : `Bajarish uchun: ${activeTest.minutes} daqiqa`}</p></div><form id="student-test-form" data-test-id="${escapeHtml(activeTest.id)}">${activeTest.questions.map((question, index) => `<fieldset class="test-question"><legend>${index + 1}. ${escapeHtml(question.q)}</legend>${question.options.map((option, optionIndex) => `<label><input type="radio" name="question-${index}" value="${optionIndex}" required> ${escapeHtml(option)}</label>`).join('')}</fieldset>`).join('')}<button class="primary-btn" type="submit">${state.language === 'ru' ? 'Завершить тест' : 'Testni yakunlash'}</button></form>`
      : `<div class="section-header"><h2>${getText('tests')}</h2></div>${panelTable([getText('test'), state.language === 'ru' ? 'Время' : 'Vaqt', getText('group'), getText('results')], studentTests.map((test) => [escapeHtml(test.title), `${test.minutes} min`, escapeHtml(getGroupById(test.groupId)?.name || '—'), `<button class="secondary-btn" data-action="start-test" data-id="${escapeHtml(test.id)}">${state.language === 'ru' ? 'Начать' : 'Boshlash'}</button>`]))}<h3>${state.language === 'ru' ? 'Результаты попыток' : 'Urinishlar natijasi'}</h3>${panelTable([getText('test'), state.language === 'ru' ? 'Результат' : 'Natija'], (student.testResults || []).map((result) => [escapeHtml(result.testTitle || studentTests.find((test) => test.id === result.testId)?.title || 'Тест'), `${result.score}%`]))}${latestTestResult?.answers?.length ? `<section class="test-review-panel"><div class="test-review-summary"><strong>${latestTestResult.score}%</strong><div><h3>${state.language === 'ru' ? 'Разбор последней попытки' : 'Oxirgi urinish tahlili'}</h3><p>${latestTestResult.reviewStatus === 'pending' ? (state.language === 'ru' ? 'Ошибки отправлены преподавателю на проверку.' : 'Xatolar o‘qituvchiga tekshiruv uchun yuborildi.') : latestTestResult.reviewStatus === 'reviewed' ? (state.language === 'ru' ? 'Преподаватель проверил результат.' : 'O‘qituvchi natijani tekshirdi.') : (state.language === 'ru' ? 'Все ответы верные.' : 'Barcha javoblar to‘g‘ri.')}</p></div></div><div class="test-answer-list">${latestTestResult.answers.map((answer, index) => `<article class="test-answer-card ${answer.isCorrect ? 'is-correct' : 'is-incorrect'}"><div class="test-answer-heading"><strong>${state.language === 'ru' ? `Вопрос ${index + 1}` : `Savol ${index + 1}`}</strong><span>${answer.isCorrect ? (state.language === 'ru' ? 'Верно' : 'To‘g‘ri') : (state.language === 'ru' ? 'Нужна проверка' : 'Tekshirish kerak')}</span></div><p>${escapeHtml(answer.question)}</p><p><strong>${state.language === 'ru' ? 'Ваш ответ:' : 'Javobingiz:'}</strong> ${escapeHtml(answer.selectedAnswer || (state.language === 'ru' ? 'Нет ответа' : 'Javob yo‘q'))}</p>${answer.isCorrect ? '' : `<p><strong>${state.language === 'ru' ? 'Правильный ответ:' : 'To‘g‘ri javob:'}</strong> ${escapeHtml(answer.correctAnswer)}</p>`}<p class="test-explanation"><strong>${state.language === 'ru' ? 'Объяснение:' : 'Izoh:'}</strong> ${escapeHtml(answer.explanation)}</p></article>`).join('')}</div></section>` : ''}`;
  } else if (state.currentPage === 'student-attendance') {
    const attended = attendanceRecords.filter((record) => record.status === 'present' || record.status === 'late').length;
    const rate = attendanceRecords.length ? Math.round((attended / attendanceRecords.length) * 100) : 0;
    pageContent = `<div class="section-header"><h2>${getText('attendance')}</h2><p>${state.language === 'ru' ? `Посещаемость: ${rate}%` : `Davomat: ${rate}%`}</p></div>${panelTable([getText('group'), 'Дата', getText('status')], attendanceRecords.map((record) => [getGroupById(record.groupId)?.name || '—', record.date, record.status]))}`;
  } else if (state.currentPage === 'student-finance') {
    pageContent = `<div class="section-header"><h2>${getText('finance')}</h2><p>${state.language === 'ru' ? `Текущая задолженность: ${formatMoney(student.debt || 0)}` : `Joriy qarzdorlik: ${formatMoney(student.debt || 0)}`}</p></div>${panelTable([getText('amount'), getText('dueDate'), getText('status'), state.language === 'ru' ? 'Способ оплаты' : 'To‘lov usuli'], payments.map((payment) => [formatMoney(payment.amount), payment.date, payment.status, payment.method]))}`;
  } else if (state.currentPage === 'student-profile') {
    pageContent = `<div class="section-header"><h2>${getText('profile')}</h2></div><form id="student-profile-form" class="form-grid"><div class="field"><label>${getText('firstName')} ${getText('lastName')}</label><input class="input" name="name" value="${student.name}" required></div><div class="field"><label>${getText('phone')}</label><input class="input" name="phone" value="${student.phone || ''}" required></div><div class="field"><label>${getText('email')}</label><input class="input" name="email" type="email" value="${student.email || ''}"></div><div class="field"><label>${getText('languagePref')}</label><select class="select" name="language"><option value="Russian" ${student.language === 'Russian' ? 'selected' : ''}>${state.language === 'ru' ? 'Русский' : 'Rus tili'}</option><option value="Uzbek Latin" ${student.language === 'Uzbek Latin' ? 'selected' : ''}>${state.language === 'ru' ? 'Узбекский' : 'O‘zbek tili'}</option></select></div><button class="primary-btn" type="submit">${getText('save')}</button></form>`;
  }

  return `
    <main class="page dashboard-page">
      <div class="container student-shell">
        ${buildRoleSidebar(panelItems)}
        <div class="main-panel">
          <div class="panel-card">${pageContent}</div>
        </div>
      </div>
    </main>
  `;
}

function renderTeacherPanel() {
  const teacher = state.teachers.find((item) => item.id === state.session?.teacherId) || state.teachers[0];
  const groups = state.groups.filter((group) => group.teacherId === teacher.id);
  const teacherGroupIds = new Set(groups.map((group) => group.id));
  const teacherLessons = state.schedule.filter((lesson) => lesson.teacherId === teacher.id);
  const teacherAssignments = state.assignments.filter((assignment) => assignment.teacherId === teacher.id);
  const teacherTests = state.tests.filter((test) => teacherGroupIds.has(test.groupId));
  const teacherTestAttempts = state.students.flatMap((student) => (student.testResults || [])
    .filter((attempt) => teacherTests.some((test) => test.id === attempt.testId))
    .map((attempt) => ({ student, attempt, test: teacherTests.find((test) => test.id === attempt.testId) })))
    .sort((left, right) => String(right.attempt.completedAt || '').localeCompare(String(left.attempt.completedAt || '')));

  const panelItems = [
    { key: 'teacher-dashboard', label: getText('dashboard') },
    { key: 'teacher-groups', label: getText('groups') },
    { key: 'teacher-schedule', label: getText('schedule') },
    { key: 'teacher-attendance', label: getText('attendance') },
    { key: 'teacher-homework', label: getText('homework') },
    { key: 'teacher-tests', label: getText('tests') },
    { key: 'teacher-results', label: getText('results') }
  ];

  let pageContent = `
    <div class="section-header"><h2>${teacher.name}</h2><p>${state.language === 'ru' ? 'Рабочая панель преподавателя' : 'O‘qituvchi ish paneli'}</p></div>
    <div class="kpi-row">
      <div class="kpi-box"><span>${getText('groups')}</span><strong>${groups.length}</strong></div>
      <div class="kpi-box"><span>${getText('totalStudents')}</span><strong>${groups.reduce((sum, group) => sum + group.students.length, 0)}</strong></div>
      <div class="kpi-box"><span>${getText('homework')}</span><strong>${teacherAssignments.length}</strong></div>
      <div class="kpi-box"><span>${getText('attendance')}</span><strong>${teacherLessons.length ? '91%' : '—'}</strong></div>
    </div>
    <div class="summary-grid">
      <div class="mini-card"><h3>${getText('groups')}</h3>${groups.map((group) => `<div class="list-item"><span>${group.name}</span><span>${group.students.length}</span></div>`).join('')}</div>
      <div class="mini-card"><h3>${getText('upcomingLessonsPanel')}</h3>${teacherLessons.slice(0, 3).map((lesson) => `<div class="list-item"><span>${lesson.title}</span><span>${lesson.date}</span></div>`).join('')}</div>
      <div class="mini-card"><h3>${getText('homework')}</h3>${teacherAssignments.slice(0, 3).map((assignment) => `<div class="list-item"><span>${assignment.title}</span><span>${assignment.status}</span></div>`).join('')}</div>
    </div>`;

  if (state.currentPage === 'teacher-groups') {
    pageContent = `<div class="section-header"><h2>${getText('groups')}</h2></div>${groups.map((group) => `<section class="table-card"><h3>${group.name} · ${localizedCourseTitle(getCourseById(group.courseId))}</h3><p>${group.schedule} · ${group.room}</p>${panelTable([getText('student'), getText('phone'), getText('email')], group.students.map((studentId) => {
      const student = getStudentById(studentId);
      return [student?.name || '—', student?.phone || '—', student?.email || '—'];
    }))}</section>`).join('') || '<div class="empty-state">No groups</div>'}`;
  } else if (state.currentPage === 'teacher-schedule') {
    pageContent = `<div class="section-header"><h2>${getText('schedule')}</h2></div>${panelTable([state.language === 'ru' ? 'Занятие' : 'Dars', 'Дата', 'Время', getText('group'), getText('room'), getText('status')], teacherLessons.map((lesson) => [escapeHtml(lesson.title), escapeHtml(lesson.date), `${escapeHtml(lesson.startTime)}–${escapeHtml(lesson.endTime)}`, escapeHtml(getGroupById(lesson.groupId)?.name || '—'), escapeHtml(lesson.room), escapeHtml(lesson.status)]))}<section class="table-card"><h3>${state.language === 'ru' ? 'Добавить занятие' : 'Dars qo‘shish'}</h3><form id="teacher-lesson-form" class="form-grid"><div class="field"><label>${getText('group')}</label><select class="select" name="groupId" required>${groups.map((group) => `<option value="${escapeHtml(group.id)}">${escapeHtml(group.name)}</option>`).join('')}</select></div><div class="field"><label>${state.language === 'ru' ? 'Тема занятия' : 'Dars mavzusi'}</label><input class="input" name="title" required></div><div class="field"><label>Дата</label><input class="input" name="date" type="date" required></div><div class="field"><label>${getText('start')}</label><input class="input" name="startTime" type="time" required></div><div class="field"><label>${getText('end')}</label><input class="input" name="endTime" type="time" required></div><div class="field"><label>${getText('room')}</label><input class="input" name="room" value="Online"></div><button class="primary-btn" type="submit">${getText('save')}</button></form></section>`;
  } else if (state.currentPage === 'teacher-attendance') {
    pageContent = `<div class="section-header"><h2>${getText('attendance')}</h2></div><form id="teacher-attendance-form"><div class="field"><label>${getText('group')}</label><select class="select" name="groupId" data-action="attendance-group">${groups.map((group) => `<option value="${group.id}">${group.name}</option>`).join('')}</select></div><div id="attendance-student-list">${groups[0] ? attendanceStudentRows(groups[0]) : '<div class="empty-state">No groups</div>'}</div><button class="primary-btn" type="submit">${state.language === 'ru' ? 'Сохранить посещаемость' : 'Davomatni saqlash'}</button></form>`;
  } else if (state.currentPage === 'teacher-homework') {
    const submissions = teacherAssignments.flatMap((assignment) => Object.entries(assignment.submissions || {}).map(([studentId, submission]) => ({ assignment, studentId, submission })));
    pageContent = `<div class="section-header"><h2>${getText('homework')}</h2><p>${state.language === 'ru' ? 'Создавайте задания и проверяйте ответы учеников.' : 'Vazifalar yarating va o‘quvchilar javoblarini tekshiring.'}</p></div><section class="table-card"><h3>${state.language === 'ru' ? 'Новое задание' : 'Yangi vazifa'}</h3><form id="teacher-assignment-form" class="form-grid"><div class="field"><label>${getText('group')}</label><select class="select" name="groupId" required>${groups.map((group) => `<option value="${escapeHtml(group.id)}">${escapeHtml(group.name)}</option>`).join('')}</select></div><div class="field"><label>${state.language === 'ru' ? 'Название' : 'Nomi'}</label><input class="input" name="title" required></div><div class="field"><label>${getText('description')}</label><textarea class="textarea" name="description" required></textarea></div><div class="field"><label>${state.language === 'ru' ? 'Срок сдачи' : 'Topshirish muddati'}</label><input class="input" name="dueDate" type="date" required></div><button class="primary-btn" type="submit">${state.language === 'ru' ? 'Опубликовать задание' : 'Vazifani e’lon qilish'}</button></form></section><div class="teacher-work-heading"><h3>${state.language === 'ru' ? 'Ответы учеников' : 'O‘quvchilar javoblari'}</h3><span>${submissions.length} ${state.language === 'ru' ? 'работ' : 'ta ish'}</span></div>${submissions.length ? `<div class="teacher-submission-list">${submissions.map(({ assignment, studentId, submission }) => {
      const student = getStudentById(studentId);
      return `<article class="teacher-submission-card"><div class="teacher-submission-heading"><div><span class="teacher-submission-student">${escapeHtml(student?.name || '—')}</span><span class="teacher-submission-assignment">${escapeHtml(assignment.title)} · ${escapeHtml(getGroupById(assignment.groupId)?.name || '—')}</span></div><span class="status-chip">${localizedSubmissionStatus(submission.grade !== undefined ? 'checked' : submission.status)}</span></div><div class="teacher-submission-answer"><strong>${state.language === 'ru' ? 'Ответ ученика' : 'O‘quvchi javobi'}</strong><p>${escapeHtml(submission.answer)}</p></div><form class="teacher-grade-form" data-assignment-id="${escapeHtml(assignment.id)}" data-student-id="${escapeHtml(studentId)}"><div class="field"><label>${state.language === 'ru' ? 'Оценка (0–100)' : 'Baho (0–100)'}</label><input class="input" type="number" name="grade" min="0" max="100" step="1" value="${submission.grade ?? ''}" required></div><div class="field"><label>${state.language === 'ru' ? 'Комментарий ученику' : 'O‘quvchiga izoh'}</label><textarea class="textarea" name="comment" placeholder="${state.language === 'ru' ? 'Что получилось и что улучшить' : 'Nimani yaxshilash kerak'}">${escapeHtml(submission.comment || '')}</textarea></div><button class="primary-btn" type="submit">${state.language === 'ru' ? 'Сохранить проверку' : 'Tekshiruvni saqlash'}</button></form>${submission.grade !== undefined ? `<div class="teacher-saved-grade">${state.language === 'ru' ? `Последняя оценка: ${submission.grade}/100` : `Oxirgi baho: ${submission.grade}/100`}</div>` : ''}</article>`;
    }).join('')}</div>` : `<div class="empty-state">${state.language === 'ru' ? 'Пока нет отправленных работ. Ответы появятся здесь после отправки учеником.' : 'Hozircha yuborilgan ishlar yo‘q. O‘quvchi javob yuborgach, ular shu yerda ko‘rinadi.'}</div>`}`;
  } else if (state.currentPage === 'teacher-tests') {
    const attemptRows = teacherTestAttempts.map(({ student, attempt, test }) => {
      const wrongAnswers = (attempt.answers || []).filter((answer) => !answer.isCorrect);
      const needsReview = attempt.reviewStatus === 'pending' || (!attempt.reviewStatus && wrongAnswers.length > 0);
      const status = needsReview ? 'pending' : attempt.reviewStatus || 'completed';
      return `<article class="teacher-test-attempt ${needsReview ? 'needs-review' : ''}"><div class="teacher-test-attempt-heading"><div><strong>${escapeHtml(student.name)}</strong><span>${escapeHtml(test.title)} · ${escapeHtml(getGroupById(test.groupId)?.name || '—')}</span></div><div class="teacher-test-score"><strong>${attempt.score}%</strong><span>${localizedSubmissionStatus(status)}</span></div></div>${wrongAnswers.length ? `<div class="teacher-test-errors">${wrongAnswers.map((answer) => `<div class="teacher-test-error"><strong>${escapeHtml(answer.question)}</strong><p>${state.language === 'ru' ? 'Ответ ученика:' : 'O‘quvchi javobi:'} ${escapeHtml(answer.selectedAnswer || '—')}</p><p>${state.language === 'ru' ? 'Правильный ответ:' : 'To‘g‘ri javob:'} ${escapeHtml(answer.correctAnswer)}</p></div>`).join('')}</div>` : `<p class="teacher-test-clean">${state.language === 'ru' ? 'Ошибок в этой попытке нет.' : 'Bu urinishda xatolar yo‘q.'}</p>`}${needsReview ? `<button class="secondary-btn" data-action="mark-test-reviewed" data-student-id="${escapeHtml(student.id)}" data-attempt-id="${escapeHtml(attempt.id)}">${state.language === 'ru' ? 'Отметить проверенным' : 'Tekshirildi deb belgilash'}</button>` : ''}</article>`;
    });
    pageContent = `<div class="section-header"><h2>${getText('tests')}</h2><p>${state.language === 'ru' ? 'Тесты ваших групп, попытки и ответы, требующие внимания.' : 'Guruhlaringiz testlari, urinishlar va e’tibor talab qiladigan javoblar.'}</p></div><div class="teacher-test-toolbar"><div><h3>${state.language === 'ru' ? 'Тесты групп' : 'Guruh testlari'}</h3><p>${state.language === 'ru' ? 'Выгрузка доступна только преподавателю своих групп.' : 'Yuklab olish faqat o‘z guruhlari o‘qituvchisiga ochiq.'}</p></div><button class="secondary-btn" data-action="export-teacher-test-results">${state.language === 'ru' ? 'Скачать тесты и результаты CSV' : 'Testlar va natijalarni CSV yuklab olish'}</button></div>${panelTable([getText('test'), getText('group'), state.language === 'ru' ? 'Вопросов' : 'Savollar', state.language === 'ru' ? 'Время' : 'Vaqt', state.language === 'ru' ? 'Попыток' : 'Urinishlar'], teacherTests.map((test) => [escapeHtml(test.title), escapeHtml(getGroupById(test.groupId)?.name || '—'), test.questions.length, `${test.minutes} min`, teacherTestAttempts.filter((item) => item.test.id === test.id).length]))}<div class="teacher-work-heading"><h3>${state.language === 'ru' ? 'Попытки учеников' : 'O‘quvchilar urinishlari'}</h3><span>${teacherTestAttempts.filter(({ attempt }) => attempt.reviewStatus === 'pending').length} ${state.language === 'ru' ? 'на проверке' : 'tekshiruvda'}</span></div>${attemptRows.length ? `<div class="teacher-test-attempt-list">${attemptRows.join('')}</div>` : `<div class="empty-state">${state.language === 'ru' ? 'Попыток пока нет. После прохождения теста результат появится здесь.' : 'Hozircha urinishlar yo‘q. Test topshirilgach, natija shu yerda ko‘rinadi.'}</div>`}`;
  } else if (state.currentPage === 'teacher-results') {
    const rows = groups.flatMap((group) => group.students.map((studentId) => {
      const student = getStudentById(studentId);
      const records = state.attendance.filter((record) => record.studentId === studentId && record.groupId === group.id);
      const attended = records.filter((record) => record.status === 'present' || record.status === 'late').length;
      const rate = records.length ? `${Math.round(attended / records.length * 100)}%` : '—';
      return [student?.name || '—', group.name, rate, (student?.testResults || []).map((result) => `${result.score}%`).join(', ') || '—'];
    }));
    pageContent = `<div class="section-header"><h2>${getText('results')}</h2></div>${panelTable([getText('student'), getText('group'), getText('attendance'), getText('tests')], rows)}`;
  }

  return `
    <main class="page dashboard-page">
      <div class="container teacher-shell">
        ${buildRoleSidebar(panelItems)}
        <div class="main-panel">
          <div class="panel-card">${pageContent}</div>
        </div>
      </div>
    </main>
  `;
}

function renderAdminPanel() {
  const panelItems = [
    { key: 'dashboard', label: getText('dashboard'), active: true },
    { key: 'students', label: getText('student') },
    { key: 'teachers', label: getText('teacher') },
    { key: 'courses', label: getText('courses') },
    { key: 'groups', label: getText('groups') },
    { key: 'schedule', label: getText('schedule') },
    { key: 'attendance', label: getText('attendance') },
    { key: 'homework', label: getText('homework') },
    { key: 'finance', label: getText('finance') },
    { key: 'applications', label: getText('applications') },
    { key: 'notifications', label: getText('notifications') },
    { key: 'settings', label: getText('settings') }
  ];

  let pageContent = `
    <div class="section-header"><h2>${getText('overview')}</h2></div>
    <div class="kpi-row">
      <div class="kpi-box"><span>${getText('totalStudents')}</span><strong>${state.students.length}</strong></div>
      <div class="kpi-box"><span>${getText('totalTeachers')}</span><strong>${state.teachers.length}</strong></div>
      <div class="kpi-box"><span>${getText('totalCourses')}</span><strong>${state.courses.length}</strong></div>
      <div class="kpi-box"><span>${getText('totalGroups')}</span><strong>${state.groups.length}</strong></div>
    </div>
    <div class="summary-grid">
      <div class="mini-card"><h3>${getText('newApplications')}</h3>${state.applications.slice(0, 4).map((item) => `<div class="list-item"><span>${item.studentName}</span><span class="badge ${item.status}">${item.status}</span></div>`).join('')}</div>
      <div class="mini-card"><h3>${getText('recentActions')}</h3>${state.actions.slice(0, 4).map((action) => `<div class="list-item"><span>${action.title}</span><span>${action.time}</span></div>`).join('')}</div>
      <div class="mini-card"><h3>${getText('upcomingLessonsPanel')}</h3>${state.schedule.slice(0, 3).map((lesson) => `<div class="list-item"><span>${lesson.title}</span><span>${lesson.date}</span></div>`).join('')}</div>
      <div class="mini-card"><h3>${getText('finance')}</h3>${state.finance.slice(0, 3).map((item) => `<div class="list-item"><span>${item.type}</span><span>${formatMoney(item.amount)}</span></div>`).join('')}</div>
    </div>
    <div class="data-actions" style="margin-top:18px;">
      <button class="primary-btn" data-action="export-json">${getText('exportJson')}</button>
      <button class="secondary-btn" data-action="export-csv">${getText('exportCsv')}</button>
      <button class="secondary-btn" data-action="import-json">${getText('importJson')}</button>
      <button class="danger-btn" data-action="restore-demo">${getText('restoreDemo')}</button>
    </div>`;

  if (state.currentPage === 'students') {
    pageContent = `<div class="section-header"><h2>${getText('studentManagement')}</h2></div>${panelTable([getText('student'), getText('email'), getText('phone'), getText('status'), getText('groups')], state.students.map((student) => [student.name, student.email, student.phone, student.status, state.groups.filter((group) => group.students.includes(student.id)).map((group) => group.name).join(', ') || '—']))}`;
  } else if (state.currentPage === 'teachers') {
    pageContent = `<div class="section-header"><h2>${getText('teacherManagement')}</h2></div>${panelTable([getText('teacher'), getText('email'), getText('phone'), getText('category'), getText('groups')], state.teachers.map((teacher) => [teacher.name, teacher.email, teacher.phone, localizedSpecialty(teacher.specialty), state.groups.filter((group) => group.teacherId === teacher.id).map((group) => group.name).join(', ') || '—']))}`;
  } else if (state.currentPage === 'courses') {
    pageContent = `<div class="section-header"><h2>${getText('courseManagement')}</h2></div>${panelTable([getText('courses'), getText('category'), getText('teacher'), getText('duration'), getText('amount'), getText('status')], state.courses.map((course) => [localizedCourseTitle(course), localizedCategory(course), getTeacherById(course.teacherId)?.name || '—', localizedDuration(course.duration), formatMoney(course.price), course.status]))}`;
  } else if (state.currentPage === 'groups') {
    pageContent = `<div class="section-header"><h2>${getText('groups')}</h2></div>${panelTable([getText('group'), getText('courses'), getText('teacher'), getText('totalStudents'), getText('schedule'), getText('room')], state.groups.map((group) => [group.name, localizedCourseTitle(getCourseById(group.courseId)), getTeacherById(group.teacherId)?.name || '—', `${group.students.length}/${group.maxStudents}`, group.schedule, group.room]))}`;
  } else if (state.currentPage === 'schedule') {
    pageContent = `<div class="section-header"><h2>${getText('schedule')}</h2></div>${panelTable([state.language === 'ru' ? 'Занятие' : 'Dars', 'Дата', 'Время', getText('group'), getText('teacher'), getText('room'), getText('status')], state.schedule.map((lesson) => [lesson.title, lesson.date, `${lesson.startTime}–${lesson.endTime}`, getGroupById(lesson.groupId)?.name || '—', getTeacherById(lesson.teacherId)?.name || '—', lesson.room, lesson.status]))}`;
  } else if (state.currentPage === 'attendance') {
    pageContent = `<div class="section-header"><h2>${getText('attendance')}</h2></div>${panelTable([getText('student'), getText('group'), 'Дата', getText('status')], state.attendance.map((record) => [getStudentById(record.studentId)?.name || '—', getGroupById(record.groupId)?.name || '—', record.date, record.status]))}`;
  } else if (state.currentPage === 'homework') {
    pageContent = `<div class="section-header"><h2>${getText('homework')}</h2></div>${panelTable([getText('assignment'), getText('group'), getText('teacher'), state.language === 'ru' ? 'Срок сдачи' : 'Topshirish muddati', getText('status')], state.assignments.map((assignment) => [assignment.title, getGroupById(assignment.groupId)?.name || '—', getTeacherById(assignment.teacherId)?.name || '—', assignment.dueDate, assignment.status]))}`;
  } else if (state.currentPage === 'finance') {
    pageContent = `<div class="section-header"><h2>${getText('finance')}</h2></div>${panelTable([getText('student'), getText('amount'), getText('status'), getText('dueDate'), state.language === 'ru' ? 'Способ' : 'Usul'], state.payments.map((payment) => [getStudentById(payment.studentId)?.name || '—', formatMoney(payment.amount), payment.status, payment.date, payment.method]))}<h3>${state.language === 'ru' ? 'Расходы и поступления' : 'Xarajatlar va tushumlar'}</h3>${panelTable([state.language === 'ru' ? 'Тип' : 'Turi', state.language === 'ru' ? 'Категория' : 'Toifa', getText('amount'), 'Дата'], state.finance.map((item) => [item.type, item.category, formatMoney(item.amount), item.date]))}`;
  } else if (state.currentPage === 'applications') {
    pageContent = `<div class="section-header"><h2>${getText('applications')}</h2></div>${panelTable([getText('student'), getText('phone'), getText('courses'), 'Дата', getText('comments'), getText('status')], state.applications.map((application) => [application.studentName, application.phone, localizedCourseTitle(getCourseById(application.courseId)), application.date, application.comment || '—', `<select class="select" data-action="application-status" data-id="${application.id}"><option value="new" ${application.status === 'new' ? 'selected' : ''}>${state.language === 'ru' ? 'Новая' : 'Yangi'}</option><option value="processing" ${application.status === 'processing' ? 'selected' : ''}>${state.language === 'ru' ? 'В обработке' : 'Jarayonda'}</option><option value="contacted" ${application.status === 'contacted' ? 'selected' : ''}>${state.language === 'ru' ? 'Связались' : 'Bog‘lanildi'}</option><option value="enrolled" ${application.status === 'enrolled' ? 'selected' : ''}>${state.language === 'ru' ? 'Записан' : 'Yozildi'}</option><option value="rejected" ${application.status === 'rejected' ? 'selected' : ''}>${state.language === 'ru' ? 'Отклонена' : 'Rad etildi'}</option></select>`]))}`;
  } else if (state.currentPage === 'notifications') {
    pageContent = `<div class="section-header"><h2>${getText('notifications')}</h2></div>${panelTable([state.language === 'ru' ? 'Уведомление' : 'Bildirishnoma', getText('description'), 'Дата'], state.notifications.map((notification) => [notification.title, notification.detail, notification.date]))}`;
  } else if (state.currentPage === 'settings') {
    pageContent = `<div class="section-header"><h2>${getText('settings')}</h2></div><section class="settings-card"><h3>${getText('brand')}</h3><p>${state.language === 'ru' ? 'Демо-хранилище: данные сохраняются в этом браузере.' : 'Demo xotira: ma’lumotlar shu brauzerda saqlanadi.'}</p><div class="data-actions"><button class="primary-btn" data-action="export-json">${getText('exportJson')}</button><button class="secondary-btn" data-action="import-json">${getText('importJson')}</button><button class="danger-btn" data-action="restore-demo">${getText('restoreDemo')}</button></div></section>`;
  }

  return `
    <main class="page dashboard-page">
      <div class="container admin-shell">
        ${buildRoleSidebar(panelItems)}
        <div class="main-panel">
          <div class="panel-card">${pageContent}</div>
        </div>
      </div>
    </main>
  `;
}

function renderAccountantPanel() {
  const panelItems = [
    { key: 'accounting', label: state.language === 'ru' ? 'Обзор' : 'Umumiy ko‘rinish' },
    { key: 'payments', label: getText('payments') },
    { key: 'debts', label: getText('debts') },
    { key: 'reports', label: state.language === 'ru' ? 'Отчёты' : 'Hisobotlar' }
  ];
  const totalIncome = state.payments.filter((payment) => payment.status === 'paid' || payment.status === 'installment').reduce((sum, payment) => sum + Number(payment.amount || 0), 0);
  const totalDebt = state.students.reduce((sum, student) => sum + Number(student.debt || 0), 0);
  const totalExpenses = state.finance.filter((item) => item.type === 'Expense').reduce((sum, item) => sum + Number(item.amount || 0), 0);
  let pageContent = `
    <div class="section-header"><h2>${state.language === 'ru' ? 'Финансовый обзор' : 'Moliyaviy ko‘rinish'}</h2><p>${state.language === 'ru' ? 'Платежи, задолженности и поступления по учебному центру.' : 'O‘quv markazining to‘lovlari, qarzlari va tushumlari.'}</p></div>
    <div class="kpi-row">
      <div class="kpi-box"><span>${state.language === 'ru' ? 'Оплачено' : 'To‘langan'}</span><strong>${formatMoney(totalIncome)}</strong></div>
      <div class="kpi-box"><span>${getText('debts')}</span><strong>${formatMoney(totalDebt)}</strong></div>
      <div class="kpi-box"><span>${state.language === 'ru' ? 'Расходы' : 'Xarajatlar'}</span><strong>${formatMoney(totalExpenses)}</strong></div>
      <div class="kpi-box"><span>${state.language === 'ru' ? 'Платежей' : 'To‘lovlar'}</span><strong>${state.payments.length}</strong></div>
    </div>
    <div class="section-header"><h2>${state.language === 'ru' ? 'Последние платежи' : 'So‘nggi to‘lovlar'}</h2></div>
    ${panelTable([getText('student'), getText('amount'), getText('status'), getText('dueDate')], state.payments.slice(0, 8).map((payment) => [escapeHtml(getStudentById(payment.studentId)?.name || '—'), formatMoney(payment.amount), escapeHtml(payment.status), escapeHtml(payment.date)]))}`;

  if (state.currentPage === 'payments') {
    pageContent = `<div class="section-header"><h2>${getText('payments')}</h2><p>${state.language === 'ru' ? 'Все платежи учеников и их текущий статус.' : 'O‘quvchilarning barcha to‘lovlari va joriy holati.'}</p></div>${panelTable([getText('student'), getText('amount'), getText('status'), getText('dueDate'), state.language === 'ru' ? 'Способ оплаты' : 'To‘lov usuli'], state.payments.map((payment) => [escapeHtml(getStudentById(payment.studentId)?.name || '—'), formatMoney(payment.amount), escapeHtml(payment.status), escapeHtml(payment.date), escapeHtml(payment.method)]))}`;
  } else if (state.currentPage === 'debts') {
    const debtors = state.students.filter((student) => Number(student.debt || 0) > 0);
    pageContent = `<div class="section-header"><h2>${getText('debts')}</h2><p>${state.language === 'ru' ? `Общая сумма задолженности: ${formatMoney(totalDebt)}` : `Umumiy qarzdorlik: ${formatMoney(totalDebt)}`}</p></div>${panelTable([getText('student'), getText('phone'), getText('email'), state.language === 'ru' ? 'Задолженность' : 'Qarz'], debtors.map((student) => [escapeHtml(student.name), escapeHtml(student.phone), escapeHtml(student.email), formatMoney(student.debt)]))}`;
  } else if (state.currentPage === 'reports') {
    pageContent = `<div class="section-header"><h2>${state.language === 'ru' ? 'Финансовые отчёты' : 'Moliyaviy hisobotlar'}</h2><p>${state.language === 'ru' ? 'Поступления и расходы учебного центра.' : 'O‘quv markazining tushumlari va xarajatlari.'}</p></div><div class="kpi-row"><div class="kpi-box"><span>${state.language === 'ru' ? 'Поступления' : 'Tushumlar'}</span><strong>${formatMoney(state.finance.filter((item) => item.type === 'Income').reduce((sum, item) => sum + Number(item.amount || 0), 0))}</strong></div><div class="kpi-box"><span>${state.language === 'ru' ? 'Расходы' : 'Xarajatlar'}</span><strong>${formatMoney(totalExpenses)}</strong></div></div>${panelTable([state.language === 'ru' ? 'Тип операции' : 'Operatsiya turi', state.language === 'ru' ? 'Категория' : 'Toifa', getText('amount'), 'Дата'], state.finance.map((item) => [escapeHtml(item.type), escapeHtml(item.category), formatMoney(item.amount), escapeHtml(item.date)]))}`;
  }

  return `
    <main class="page dashboard-page">
      <div class="container accountant-shell">
        ${buildRoleSidebar(panelItems)}
        <div class="main-panel">
          <div class="panel-card">${pageContent}</div>
        </div>
      </div>
    </main>
  `;
}

function renderSystemRoleView() {
  if (!state.session) {
    state.currentPage = 'home';
    return renderHomePage();
  }

  switch (state.session.role) {
    case 'student':
      return renderStudentPanel();
    case 'teacher':
      return renderTeacherPanel();
    case 'accountant':
      return renderAccountantPanel();
    case 'admin':
    case 'superadmin':
      return renderAdminPanel();
    default:
      return renderHomePage();
  }
}

function handleCourseEnrollment(event) {
  event.preventDefault();
  const form = event.target;
  const formData = new FormData(form);
  const courseId = form.dataset.courseId;
  const groupId = formData.get('groupId');
  const submittedName = String(formData.get('fullName') || '').trim();
  const nameParts = submittedName ? submittedName.split(/\s+/) : [formData.get('firstName') || '', formData.get('lastName') || ''];
  const application = {
    id: `app-${Date.now()}`,
    studentName: nameParts.join(' ').trim(),
    phone: formData.get('phone'),
    email: formData.get('email'),
    courseId,
    group: groupId,
    date: new Date().toISOString().slice(0, 10),
    comment: formData.get('comment') || '',
    status: 'new'
  };
  state.applications.unshift(application);
  state.notifications.unshift({ id: `notif-${Date.now()}`, title: 'New application', detail: `${application.studentName} enrolled in ${getCourseById(courseId)?.title?.[state.language] || 'course'}.`, date: application.date });
  state.actions.unshift({ id: `action-${Date.now()}`, title: 'Enrollment application added', time: 'just now' });
  saveState();
  render();
  showToast(getSiteText('contactSent'));
}

function handleDemoLogin(event) {
  event.preventDefault();
  const form = event.target;
  const formData = new FormData(form);
  const email = formData.get('email');
  const password = formData.get('password');
  const role = formData.get('role') || 'student';
  const user = state.users.find((item) => item.email === email && item.password === password && item.role === role && item.active !== false);

  if (!user) {
    showToast('Invalid login or password.');
    return;
  }

  const defaultStudent = state.students[0]?.id || null;
  const defaultTeacher = state.teachers[0]?.id || null;
  const session = {
    userId: user.id,
    role: user.role,
    email: user.email,
    studentId: user.role === 'student' ? defaultStudent : null,
    teacherId: user.role === 'teacher' ? defaultTeacher : null
  };

  state.session = session;
  state.showUserMenu = false;
  state.currentPage = role === 'student' ? 'student-dashboard' : role === 'teacher' ? 'teacher-dashboard' : role === 'accountant' ? 'accounting' : 'dashboard';
  state.showDemoModal = false;
  const url = new URL(window.location.href);
  url.searchParams.delete('course');
  url.hash = role === 'student' ? 'student' : role === 'teacher' ? 'teacher' : role === 'accountant' ? 'accountant' : 'admin';
  window.history.pushState({}, '', url);
  saveState();
  render();
}

function handleLogout() {
  state.session = null;
  state.showUserMenu = false;
  state.currentPage = 'home';
  const url = new URL(window.location.href);
  url.searchParams.delete('course');
  url.hash = 'home';
  window.history.pushState({}, '', url);
  saveState();
  render();
}

function handleTeacherAttendance(event) {
  event.preventDefault();
  const formData = new FormData(event.target);
  const groupId = formData.get('groupId');
  const group = getGroupById(groupId);
  if (!group || state.session?.role !== 'teacher' || group.teacherId !== state.session.teacherId) {
    showToast(state.language === 'ru' ? 'Выберите свою учебную группу.' : 'O‘zingizning o‘quv guruhingizni tanlang.');
    return;
  }
  const date = new Date().toISOString().slice(0, 10);

  for (const studentId of group.students) {
    const status = formData.get(`status_${studentId}`);
    const existing = state.attendance.find((record) => record.studentId === studentId && record.groupId === groupId && record.date === date);
    if (existing) existing.status = status;
    else state.attendance.push({ id: `att-${Date.now()}-${studentId}`, studentId, groupId, date, status });
  }

  saveState();
  render();
  showToast(state.language === 'ru' ? 'Посещаемость сохранена.' : 'Davomat saqlandi.');
}

function handleTeacherLesson(event) {
  event.preventDefault();
  const formData = new FormData(event.target);
  const group = getGroupById(formData.get('groupId'));
  if (!group || state.session?.role !== 'teacher' || group.teacherId !== state.session.teacherId) {
    showToast(state.language === 'ru' ? 'Выберите свою учебную группу.' : 'O‘zingizning o‘quv guruhingizni tanlang.');
    return;
  }
  const lesson = {
    id: `lesson-${Date.now()}`,
    groupId: group.id,
    title: String(formData.get('title') || '').trim(),
    date: formData.get('date'),
    startTime: formData.get('startTime'),
    endTime: formData.get('endTime'),
    room: formData.get('room') || group.room,
    status: 'scheduled',
    teacherId: state.session.teacherId
  };
  if (lesson.endTime <= lesson.startTime) {
    showToast(state.language === 'ru' ? 'Время окончания должно быть позже времени начала.' : 'Tugash vaqti boshlanish vaqtidan keyin bo‘lishi kerak.');
    return;
  }
  const conflict = state.schedule.some((item) => item.teacherId === lesson.teacherId && item.date === lesson.date && lesson.startTime < item.endTime && lesson.endTime > item.startTime);
  if (conflict) {
    showToast(state.language === 'ru' ? 'На это время уже назначено занятие.' : 'Bu vaqtga boshqa dars belgilangan.');
    return;
  }
  state.schedule.push(lesson);
  saveState();
  render();
  showToast(state.language === 'ru' ? 'Занятие добавлено.' : 'Dars qo‘shildi.');
}

function handleTeacherAssignment(event) {
  event.preventDefault();
  const formData = new FormData(event.target);
  const group = getGroupById(formData.get('groupId'));
  if (!group || state.session?.role !== 'teacher' || group.teacherId !== state.session.teacherId) {
    showToast(state.language === 'ru' ? 'Выберите свою учебную группу.' : 'O‘zingizning o‘quv guruhingizni tanlang.');
    return;
  }
  state.assignments.unshift({
    id: `hw-${Date.now()}`,
    groupId: group.id,
    teacherId: state.session.teacherId,
    title: String(formData.get('title') || '').trim(),
    description: String(formData.get('description') || '').trim(),
    dueDate: formData.get('dueDate'),
    status: 'open',
    submissions: {}
  });
  saveState();
  render();
  showToast(state.language === 'ru' ? 'Задание добавлено.' : 'Vazifa qo‘shildi.');
}

function handleHomeworkSubmission(event) {
  event.preventDefault();
  const form = event.target;
  const assignment = state.assignments.find((item) => item.id === form.dataset.assignmentId);
  const student = getStudentById(state.session?.studentId);
  const group = getGroupById(assignment?.groupId);
  const answer = String(new FormData(form).get('answer') || '').trim();
  if (!assignment || !student || !group?.students.includes(student.id)) {
    showToast(state.language === 'ru' ? 'Это задание недоступно вашему аккаунту.' : 'Bu vazifa hisobingiz uchun mavjud emas.');
    return;
  }
  if (!answer) {
    showToast(state.language === 'ru' ? 'Добавьте ответ перед отправкой.' : 'Yuborishdan oldin javob yozing.');
    return;
  }
  assignment.submissions ||= {};
  assignment.submissions[student.id] = {
    answer,
    status: 'submitted',
    submittedAt: new Date().toISOString()
  };
  saveState();
  render();
  showToast(state.language === 'ru' ? 'Ответ отправлен преподавателю.' : 'Javob o‘qituvchiga yuborildi.');
}

function handleTestSubmission(event) {
  event.preventDefault();
  const form = event.target;
  const test = state.tests.find((item) => item.id === form.dataset.testId);
  const student = getStudentById(state.session?.studentId);
  if (!test || !student) return;
  const formData = new FormData(form);
  const answers = test.questions.map((question, index) => {
    const selectedValue = formData.get(`question-${index}`);
    const selectedIndex = selectedValue === null ? null : Number(selectedValue);
    return {
      question: question.q,
      selectedAnswer: selectedIndex === null ? '' : question.options[selectedIndex] || '',
      correctAnswer: question.options[question.answer] || '',
      explanation: localizedTestExplanation(question),
      isCorrect: selectedIndex === question.answer
    };
  });
  const correct = answers.filter((answer) => answer.isCorrect).length;
  const incorrectCount = answers.length - correct;
  const result = {
    id: `attempt-${Date.now()}-${student.id}`,
    testId: test.id,
    testTitle: test.title,
    groupId: test.groupId,
    studentId: student.id,
    score: answers.length ? Math.round((correct / answers.length) * 100) : 0,
    completedAt: new Date().toISOString(),
    answers,
    reviewStatus: incorrectCount ? 'pending' : 'not-required'
  };
  student.testResults ||= [];
  student.testResults.push(result);
  state.lastTestResultId = result.id;
  state.activeTestId = null;
  saveState();
  render();
  showToast(incorrectCount
    ? (state.language === 'ru' ? `Результат: ${result.score}%. Ошибки отправлены преподавателю.` : `Natija: ${result.score}%. Xatolar o‘qituvchiga yuborildi.`)
    : `${state.language === 'ru' ? 'Результат' : 'Natija'}: ${result.score}%`);
}

function handleStudentProfile(event) {
  event.preventDefault();
  const student = getStudentById(state.session?.studentId);
  if (!student) return;
  const formData = new FormData(event.target);
  student.name = String(formData.get('name') || '').trim();
  student.phone = String(formData.get('phone') || '').trim();
  student.email = String(formData.get('email') || '').trim();
  student.language = formData.get('language');
  saveState();
  render();
  showToast(state.language === 'ru' ? 'Профиль сохранён.' : 'Profil saqlandi.');
}

function handleTeacherGradeSubmission(event) {
  event.preventDefault();
  const form = event.target;
  const assignment = state.assignments.find((item) => item.id === form.dataset.assignmentId);
  const studentId = form.dataset.studentId;
  const submission = assignment?.submissions?.[studentId];
  if (state.session?.role !== 'teacher' || assignment?.teacherId !== state.session.teacherId || !submission) {
    showToast(state.language === 'ru' ? 'Не удалось найти работу для проверки.' : 'Tekshiriladigan ish topilmadi.');
    return;
  }

  const formData = new FormData(form);
  const grade = Number(formData.get('grade'));
  if (!Number.isInteger(grade) || grade < 0 || grade > 100) {
    showToast(state.language === 'ru' ? 'Оценка должна быть целым числом от 0 до 100.' : 'Baho 0 dan 100 gacha butun son bo‘lishi kerak.');
    return;
  }

  submission.grade = grade;
  submission.comment = String(formData.get('comment') || '').trim();
  submission.status = 'checked';
  submission.checkedAt = new Date().toISOString();
  saveState();
  render();
  showToast(state.language === 'ru' ? `Оценка сохранена: ${grade}/100.` : `Baho saqlandi: ${grade}/100.`);
}

function markTestAttemptReviewed(studentId, attemptId) {
  if (state.session?.role !== 'teacher') return;
  const teacherGroupIds = new Set(state.groups.filter((group) => group.teacherId === state.session.teacherId).map((group) => group.id));
  const student = getStudentById(studentId);
  const attempt = student?.testResults?.find((result) => result.id === attemptId);
  const test = state.tests.find((item) => item.id === attempt?.testId);
  if (!attempt || !test || !teacherGroupIds.has(test.groupId)) {
    showToast(state.language === 'ru' ? 'Не удалось найти попытку в ваших группах.' : 'Guruhlaringizda urinish topilmadi.');
    return;
  }

  attempt.reviewStatus = 'reviewed';
  attempt.reviewedAt = new Date().toISOString();
  saveState();
  render();
  showToast(state.language === 'ru' ? 'Результат отмечен как проверенный.' : 'Natija tekshirilgan deb belgilandi.');
}

function handleDemoRoleSelection(role) {
  const userMap = {
    superadmin: { email: 'superadmin@learnspace.uz', password: 'Super123' },
    admin: { email: 'admin@learnspace.uz', password: 'Admin123' },
    teacher: { email: 'teacher@learnspace.uz', password: 'Teacher123' },
    accountant: { email: 'accountant@learnspace.uz', password: 'Acc123' },
    student: { email: 'student@learnspace.uz', password: 'Student123' }
  };
  const form = document.getElementById('demo-login-form');
  if (!form) return;
  const roleField = form.querySelector('[name="role"]');
  const emailField = form.querySelector('[name="email"]');
  const passwordField = form.querySelector('[name="password"]');
  roleField.value = role;
  emailField.value = userMap[role].email;
  passwordField.value = userMap[role].password;
}

function applyCatalogFilters(event) {
  const action = event.target.dataset.action;
  if (!action) return;
  const value = event.target.value;
  if (action === 'catalog-search') state.catalogFilters.search = value;
  if (action === 'catalog-category') state.catalogFilters.category = value;
  if (action === 'catalog-price') state.catalogFilters.price = value;
  if (action === 'catalog-level') state.catalogFilters.level = value;
  if (action === 'catalog-sort') state.catalogFilters.sort = value;
  render();
}

function exportJSON() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  triggerDownload(blob, 'learnspace-data.json');
}

function exportCSV() {
  const rows = [
    ['Student', 'Course', 'Amount', 'Status'],
    ...state.payments.map((payment) => [getStudentById(payment.studentId)?.name || '', '', payment.amount, payment.status])
  ];
  const csv = rows.map((row) => row.join(',')).join('\n');
  triggerDownload(new Blob([csv], { type: 'text/csv;charset=utf-8;' }), 'learnspace-finance.csv');
}

function exportTeacherTestResults() {
  if (state.session?.role !== 'teacher') {
    showToast(state.language === 'ru' ? 'Выгрузка доступна только преподавателю.' : 'Yuklab olish faqat o‘qituvchi uchun mavjud.');
    return;
  }

  const teacherGroupIds = new Set(state.groups.filter((group) => group.teacherId === state.session.teacherId).map((group) => group.id));
  const teacherTests = state.tests.filter((test) => teacherGroupIds.has(test.groupId));
  const rows = [[
    state.language === 'ru' ? 'Группа' : 'Guruh',
    state.language === 'ru' ? 'Тест' : 'Test',
    state.language === 'ru' ? 'Вопрос' : 'Savol',
    state.language === 'ru' ? 'Варианты ответа' : 'Javob variantlari',
    state.language === 'ru' ? 'Правильный ответ' : 'To‘g‘ri javob',
    state.language === 'ru' ? 'Объяснение' : 'Izoh',
    state.language === 'ru' ? 'Ученик' : 'O‘quvchi',
    state.language === 'ru' ? 'Ответ ученика' : 'O‘quvchi javobi',
    state.language === 'ru' ? 'Результат' : 'Natija',
    state.language === 'ru' ? 'Статус проверки' : 'Tekshiruv holati',
    state.language === 'ru' ? 'Дата' : 'Sana'
  ]];

  for (const test of teacherTests) {
    const groupName = getGroupById(test.groupId)?.name || '—';
    const attempts = state.students.flatMap((student) => (student.testResults || [])
      .filter((attempt) => attempt.testId === test.id)
      .map((attempt) => ({ student, attempt })));

    if (!attempts.length) {
      for (const question of test.questions) {
        rows.push([groupName, test.title, question.q, question.options.join(' | '), question.options[question.answer], localizedTestExplanation(question), '', '', '', state.language === 'ru' ? 'Нет попыток' : 'Urinishlar yo‘q', '']);
      }
      continue;
    }

    for (const { student, attempt } of attempts) {
      const answers = attempt.answers || [];
      const reviewStatus = localizedSubmissionStatus(attempt.reviewStatus || 'completed');
      if (!answers.length) {
        rows.push([groupName, test.title, '', '', '', '', student.name, '', `${attempt.score}%`, reviewStatus, attempt.completedAt || '']);
        continue;
      }

      for (const answer of answers) {
        rows.push([
          groupName,
          test.title,
          answer.question,
          test.questions.find((question) => question.q === answer.question)?.options.join(' | ') || '',
          answer.correctAnswer,
          answer.explanation,
          student.name,
          answer.selectedAnswer,
          `${attempt.score}%`,
          reviewStatus,
          attempt.completedAt || ''
        ]);
      }
    }
  }

  const csvCell = (value) => {
    const text = String(value ?? '');
    const safeText = /^[\t\r ]*[=+\-@]/.test(text) ? `'${text}` : text;
    return `"${safeText.replace(/"/g, '""')}"`;
  };
  const csv = `\uFEFF${rows.map((row) => row.map(csvCell).join(',')).join('\r\n')}`;
  triggerDownload(new Blob([csv], { type: 'text/csv;charset=utf-8;' }), 'learnspace-tests-and-results.csv');
  showToast(state.language === 'ru' ? 'Тесты и результаты выгружены в CSV.' : 'Testlar va natijalar CSV formatida yuklab olindi.');
}

function triggerDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function restoreDemoData() {
  const restored = buildDemoData();
  Object.assign(state, restored);
  saveState();
  render();
  showToast('Demo data restored.');
}

function importJSON(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(reader.result);
      Object.assign(state, parsed);
      saveState();
      render();
      showToast('Data imported successfully.');
    } catch (error) {
      showToast('Invalid JSON file.');
    }
  };
  reader.readAsText(file);
}

function setCurrentPageFromHash() {
  const hash = window.location.hash.replace('#', '');
  const publicPages = { home: 'home', courses: 'courses', detail: 'course-detail', contact: 'home' };
  if (publicPages[hash]) {
    state.currentPage = publicPages[hash];
    return;
  }

  if (state.session) {
    const rolePages = {
      student: ['student-dashboard', 'student-courses', 'student-schedule', 'student-homework', 'student-tests', 'student-attendance', 'student-finance', 'student-profile'],
      teacher: ['teacher-dashboard', 'teacher-groups', 'teacher-schedule', 'teacher-attendance', 'teacher-homework', 'teacher-tests', 'teacher-results'],
      accountant: ['accounting', 'payments', 'debts', 'reports'],
      admin: ['dashboard', 'students', 'teachers', 'courses', 'groups', 'schedule', 'attendance', 'homework', 'finance', 'applications', 'notifications', 'settings'],
      superadmin: ['dashboard', 'students', 'teachers', 'courses', 'groups', 'schedule', 'attendance', 'homework', 'finance', 'applications', 'notifications', 'settings']
    };
    const roleHashPages = {
      student: { student: 'student-dashboard' },
      teacher: { teacher: 'teacher-dashboard' },
      accountant: { accountant: 'accounting' },
      admin: { admin: 'dashboard' },
      superadmin: { admin: 'dashboard', superadmin: 'dashboard' }
    };
    const requestedPage = roleHashPages[state.session.role]?.[hash] || hash;
    if (rolePages[state.session.role]?.includes(requestedPage)) state.currentPage = requestedPage;
    return;
  }

}

function render() {
  setCurrentPageFromHash();
  document.documentElement.lang = state.language === 'uzl' ? 'uz' : 'ru';

  if (state.session) {
    const rolePages = {
      student: ['student-dashboard', 'student-courses', 'student-schedule', 'student-homework', 'student-tests', 'student-attendance', 'student-finance', 'student-profile'],
      teacher: ['teacher-dashboard', 'teacher-groups', 'teacher-schedule', 'teacher-attendance', 'teacher-homework', 'teacher-tests', 'teacher-results'],
      accountant: ['accounting', 'payments', 'debts', 'reports'],
      admin: ['dashboard', 'students', 'teachers', 'courses', 'groups', 'schedule', 'attendance', 'homework', 'finance', 'applications', 'notifications', 'settings'],
      superadmin: ['dashboard', 'students', 'teachers', 'courses', 'groups', 'schedule', 'attendance', 'homework', 'finance', 'applications', 'notifications', 'settings']
    };

    const publicPages = ['home', 'courses', 'course-detail'];
    const allowedPages = rolePages[state.session.role] || [];
    if (!allowedPages.includes(state.currentPage) && !publicPages.includes(state.currentPage)) {
      state.currentPage = getRoleHomePage(state.session.role);
    }
  }

  const mainContent = (() => {
    if (state.currentPage === 'home') return renderHomePage();
    if (state.currentPage === 'courses') return renderCourseCatalog();
    if (state.currentPage === 'course-detail') return renderCourseCatalog();
    if (state.currentPage === 'student-dashboard' || state.currentPage === 'student') return renderStudentPanel();
    if (state.currentPage === 'teacher-dashboard' || state.currentPage === 'teacher') return renderTeacherPanel();
    if (state.currentPage === 'dashboard' || state.currentPage === 'admin') return renderAdminPanel();
    if (state.currentPage === 'accounting' || state.currentPage === 'payments' || state.currentPage === 'debts' || state.currentPage === 'reports') return renderAccountantPanel();
    if (state.currentPage === 'student-courses' || state.currentPage === 'student-schedule' || state.currentPage === 'student-homework' || state.currentPage === 'student-tests' || state.currentPage === 'student-attendance' || state.currentPage === 'student-finance' || state.currentPage === 'student-profile') return renderStudentPanel();
    if (state.currentPage === 'teacher-groups' || state.currentPage === 'teacher-schedule' || state.currentPage === 'teacher-attendance' || state.currentPage === 'teacher-homework' || state.currentPage === 'teacher-tests' || state.currentPage === 'teacher-results') return renderTeacherPanel();
    return renderHomePage();
  })();

  const currentCourse = new URLSearchParams(window.location.search).get('course');
  const detailContent = currentCourse ? renderCourseDetail(currentCourse) : mainContent;

  const app = document.getElementById('app');
  app.innerHTML = `${createHeader()}${detailContent}${createFooter()}${renderDemoLoginModal()}<div id="toast" class="toast" aria-live="polite"></div>`;

  if (state.showDemoModal === undefined) state.showDemoModal = false;
  const modal = document.getElementById('demo-access-modal');
  if (modal) modal.classList.toggle('hidden', !state.showDemoModal);
}

function bindEvents() {
  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-action]');
    if (!trigger) return;

    const action = trigger.dataset.action;
    if (action === 'view-home') {
      navigatePublicPage('home');
    }
    if (action === 'view-courses') {
      navigatePublicPage('courses');
    }
    if (action === 'view-contact') {
      navigatePublicPage('contact');
    }
    if (action === 'view-role-panel') {
      state.currentPage = getRoleHomePage(state.session.role);
      state.showUserMenu = false;
      const url = new URL(window.location.href);
      url.searchParams.delete('course');
      url.hash = state.currentPage;
      window.history.pushState({}, '', url);
      render();
    }
    if (action === 'logout') handleLogout();
    if (action === 'change-language') setLanguage(trigger.dataset.language);
    if (action === 'toggle-user-menu') {
      state.showUserMenu = !state.showUserMenu;
      render();
    }
    if (action === 'open-demo-access') {
      state.showUserMenu = false;
      state.showDemoModal = true;
      render();
    }
    if (action === 'close-demo-modal') {
      state.showDemoModal = false;
      render();
    }
    if (action === 'select-demo-role') {
      handleDemoRoleSelection(trigger.dataset.role);
    }
    if (action === 'view-course') {
      const url = new URL(window.location.href);
      url.searchParams.set('course', trigger.dataset.id);
      window.history.pushState({}, '', url);
      state.currentPage = 'course-detail';
      state.showUserMenu = false;
      render();
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    if (action === 'open-enrollment') {
      const courseId = trigger.dataset.id;
      const url = new URL(window.location.href);
      url.searchParams.set('course', courseId);
      window.history.pushState({}, '', url);
      state.currentPage = 'course-detail';
      state.showUserMenu = false;
      render();
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    if (action === 'enroll-scroll') {
      document.getElementById('enrollment')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(() => document.querySelector('#enrollment input[name="fullName"]')?.focus(), 450);
    }
    if (action === 'start-test') {
      state.lastTestResultId = null;
      state.activeTestId = trigger.dataset.id;
      render();
    }
    if (action === 'mark-test-reviewed') markTestAttemptReviewed(trigger.dataset.studentId, trigger.dataset.attemptId);
    if (action === 'export-teacher-test-results') exportTeacherTestResults();
    if (action === 'switch-role-panel') {
      const panelValue = trigger.dataset.panel;
      state.currentPage = panelValue;
      const url = new URL(window.location.href);
      url.searchParams.delete('course');
      url.hash = panelValue;
      window.history.pushState({}, '', url);
      render();
    }
    if (action === 'export-json') exportJSON();
    if (action === 'export-csv') exportCSV();
    if (action === 'import-json') {
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = '.json';
      input.onchange = importJSON;
      input.click();
    }
    if (action === 'restore-demo') restoreDemoData();
    if (action === 'toggle-mobile-nav') {
      const links = document.querySelector('.nav-links');
      links.classList.toggle('is-open');
    }
  });

  document.addEventListener('change', (event) => {
    const target = event.target;
    if (target.dataset.action === 'change-language') setLanguage(target.dataset.language || target.value);
    if (target.dataset.action === 'attendance-group') {
      const group = getGroupById(target.value);
      const list = document.getElementById('attendance-student-list');
      if (list && group) list.innerHTML = attendanceStudentRows(group);
    }
    if (target.dataset.action === 'application-status') {
      const application = state.applications.find((item) => item.id === target.dataset.id);
      if (state.session?.role !== 'admin' && state.session?.role !== 'superadmin') {
        showToast(state.language === 'ru' ? 'Изменять заявки может только администратор.' : 'Arizalarni faqat administrator o‘zgartirishi mumkin.');
        return;
      }
      if (!application) {
        showToast(state.language === 'ru' ? 'Заявка не найдена.' : 'Ariza topilmadi.');
        return;
      }
      application.status = target.value;
      saveState();
      render();
      showToast(state.language === 'ru' ? 'Статус заявки обновлён.' : 'Ariza holati yangilandi.');
    }
  });

  document.addEventListener('input', (event) => {
    const target = event.target;
    const action = target.dataset.action;
    if (action === 'catalog-search') {
      state.catalogFilters.search = target.value;
      const query = target.value.trim().toLocaleLowerCase();
      const cards = [...document.querySelectorAll('.course-grid .course-card')];
      let visibleCount = 0;
      for (const card of cards) {
        const visible = card.textContent.toLocaleLowerCase().includes(query);
        card.classList.toggle('hidden', !visible);
        if (visible) visibleCount += 1;
      }
      let emptyState = document.querySelector('.course-grid .search-empty-state');
      if (visibleCount === 0 && !emptyState) {
        emptyState = document.createElement('div');
        emptyState.className = 'empty-state search-empty-state';
        emptyState.textContent = state.language === 'ru' ? 'Курсы не найдены.' : 'Kurslar topilmadi.';
        document.querySelector('.course-grid')?.append(emptyState);
      } else if (visibleCount > 0) {
        emptyState?.remove();
      }
    }
  });

  document.addEventListener('change', (event) => {
    const target = event.target;
    if (target.dataset.action && target.dataset.action.startsWith('catalog-')) {
      applyCatalogFilters(event);
    }
  });

  document.addEventListener('submit', (event) => {
    const form = event.target;
    if (form.id === 'demo-login-form') {
      handleDemoLogin(event);
    }
    if (form.id === 'course-enrollment-form') {
      handleCourseEnrollment(event);
    }
    if (form.classList.contains('homework-submit-form')) handleHomeworkSubmission(event);
    if (form.id === 'student-test-form') handleTestSubmission(event);
    if (form.id === 'student-profile-form') handleStudentProfile(event);
    if (form.id === 'teacher-attendance-form') handleTeacherAttendance(event);
    if (form.id === 'teacher-lesson-form') handleTeacherLesson(event);
    if (form.id === 'teacher-assignment-form') handleTeacherAssignment(event);
    if (form.classList.contains('teacher-grade-form')) handleTeacherGradeSubmission(event);
  });

  window.addEventListener('popstate', () => {
    render();
  });
}

window.addEventListener('DOMContentLoaded', () => {
  const storedLanguage = localStorage.getItem('learnspace-language');
  if (storedLanguage === 'uzl') state.language = 'uzl';
  loadState();
  if (!LANG_OPTIONS.includes(state.language)) state.language = DEFAULT_LANG;
  bindEvents();
  render();
});
