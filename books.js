// Адрес хранилища R2. Замените только эту строку на свой адрес (без / в конце).
const R2_URL = "https://pub-b0dc5fcbaf784380bbc6fde4c22dd5f1.r2.dev";

function r2(path) {
  return R2_URL + "/" + path.split("/").map(encodeURIComponent).join("/");
}

const BOOKS = [
  { "title": "Gray's Anatomy for Students, 2020", "subject": "Анатомия", "author": "Drake", "lang": "en", "link": r2("Анатомия/Drake. Gray's Anatomy for Students 2020.pdf") },
  { "title": "Gray's Atlas of Anatomy, 2015", "subject": "Анатомия", "author": "Drake", "lang": "en", "link": r2("Анатомия/Drake. Gray's Atlas of Anatomy 2015.pdf") },
  { "title": "Нормальная анатомия человека, 2 том", "subject": "Анатомия", "author": "Гайворонский", "lang": "ru", "link": r2("Анатомия/Gayvoronskiy_I_V_-_Normalnaya_anatomia_cheloveka_T_2.pdf") },
  { "title": "Анатомия, 1 том", "subject": "Анатомия", "author": "Адайбаев", "lang": "kz", "link": r2("Анатомия/Адайбаев Анатомия 1.pdf") },
  { "title": "Анатомия, 2 том", "subject": "Анатомия", "author": "Адайбаев", "lang": "kz", "link": r2("Анатомия/Адайбаев Анатомия 2.pdf") },
  { "title": "Атлас анатомии человека", "subject": "Анатомия", "author": "Неттер", "lang": "en", "link": r2("Анатомия/АтласНеттера.PDF") },
  { "title": "Анатомия, 1 том", "subject": "Анатомия", "author": "Аубакиров", "lang": "kz", "link": r2("Анатомия/Аубакиров 1 том.pdf") },
  { "title": "Анатомия, 2 том", "subject": "Анатомия", "author": "Аубакиров", "lang": "kz", "link": r2("Анатомия/Аубакиров 2 том.pdf") },
  { "title": "Анатомия, 3 том", "subject": "Анатомия", "author": "Аубакиров", "lang": "kz", "link": r2("Анатомия/Аубакиров 3 том.pdf") },
  { "title": "Анатомия, 4 том", "subject": "Анатомия", "author": "Аубакиров", "lang": "kz", "link": r2("Анатомия/Аубакиров 4 том.pdf") },
  { "title": "Анатомия", "subject": "Анатомия", "author": "Досаев", "lang": "kz", "link": r2("Анатомия/Досаев Анатомия.pdf") },
  { "title": "Анатомия, 1 том", "subject": "Анатомия", "author": "Колесников", "lang": "ru", "link": r2("Анатомия/Колесников 1 том.pdf") },
  { "title": "Анатомия, 2 том", "subject": "Анатомия", "author": "Колесников", "lang": "ru", "link": r2("Анатомия/Колесников 2 том.pdf") },
  { "title": "Анатомия, 3 том", "subject": "Анатомия", "author": "Колесников", "lang": "ru", "link": r2("Анатомия/Колесников 3 том.pdf") },
  { "title": "Анатомия, 1 том", "subject": "Анатомия", "author": "Ракишев", "lang": "kz", "link": r2("Анатомия/Ракишев 1 том.pdf") },
  { "title": "Анатомия, 2 том", "subject": "Анатомия", "author": "Ракишев", "lang": "kz", "link": r2("Анатомия/Ракишев 2 том.pdf") },
  { "title": "Анатомия, 3 том", "subject": "Анатомия", "author": "Ракишев", "lang": "kz", "link": r2("Анатомия/Ракишев 3 том.pdf") },
  { "title": "Анатомия, 1 том", "subject": "Анатомия", "author": "Синельников", "lang": "ru", "link": r2("Анатомия/Синелников1том.pdf") },
  { "title": "Анатомия, 2 том", "subject": "Анатомия", "author": "Синельников", "lang": "ru", "link": r2("Анатомия/Синелников2том.pdf") },
  { "title": "Анатомия, 3 том", "subject": "Анатомия", "author": "Синельников", "lang": "ru", "link": r2("Анатомия/Синелников3том.pdf") },
  { "title": "Анатомия, 4 том", "subject": "Анатомия", "author": "Синельников", "lang": "ru", "link": r2("Анатомия/Синелников4том.pdf") },

  { "title": "Гистология (казахский)", "subject": "Гистология", "author": "Афанасьев", "lang": "kz", "link": r2("Гистология/Афанасьев qz.pdf") },
  { "title": "Гистология (русский)", "subject": "Гистология", "author": "Афанасьев", "lang": "ru", "link": r2("Гистология/Афанасьев rus.pdf") },
  { "title": "Гистология, 1 часть", "subject": "Гистология", "author": "Аяпова", "lang": "kz", "link": r2("Гистология/Аяпова гисто -1.pdf") },
  { "title": "Атлас по гистологии", "subject": "Гистология", "author": "Сутулов", "lang": "ru", "link": r2("Гистология/Сутулов Атлас.pdf") },
  { "title": "Термины по гистологии", "subject": "Гистология", "author": "Сапаров", "lang": "kz", "link": r2("Гистология/Термины гисто-Сапаров.pdf") },

  { "title": "BRS Physiology, 6th edition", "subject": "Физиология", "author": "Costanzo", "lang": "en", "link": r2("Физиология/BRS Physiology, 6th edition by Linda S. Costanzo PhD (.pdf") },
  { "title": "Физиология человека", "subject": "Физиология", "author": "Покровский", "lang": "ru", "link": r2("Физиология/Fiziologia_cheloveka_p_red_Pokrovskogo_Korot.pdf") },
  { "title": "Физиология человека", "subject": "Физиология", "author": "Косицкий", "lang": "ru", "link": r2("Физиология/G_I_Kositskiy_Fiziologia_cheloveka.pdf") },
  { "title": "Kaplan Physiology", "subject": "Физиология", "author": "Kaplan", "lang": "en", "link": r2("Физиология/Kaplan Physiology.pdf") },
  { "title": "Физиология", "subject": "Физиология", "author": "Агаджанян, Тель", "lang": "ru", "link": r2("Физиология/Агаджанян,Тель Физиология.pdf") },
  { "title": "Медицинская физиология, 2008", "subject": "Физиология", "author": "Гайтон", "lang": "ru", "link": r2("Физиология/Гайтон 2008.pdf") },
  { "title": "Нормальная физиология", "subject": "Физиология", "author": "Судаков", "lang": "ru", "link": r2("Физиология/Судаков – Нормальная физиология.pdf") },
  { "title": "Адам физиологиясы", "subject": "Физиология", "author": "Сәтпаева", "lang": "kz", "link": r2("Физиология/Сәтпаева_Х.Адам_физиологиясы (2).pdf") }
];

const SUBJECTS = [
  "Анатомия",
  "Гистология",
  "Физиология"
];
