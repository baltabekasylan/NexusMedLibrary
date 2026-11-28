// Сюда добавляй книги. Каждая книга это один блок между { }.
// title: название, subject: предмет, lang: "kz" / "ru" / "en",
// link: прямая ссылка на скачивание (GitHub Releases или Google Drive)
const BOOKS = [
  {
    title: "Пример: Адам физиологиясы",
    subject: "Физиология",
    lang: "kz",
    link: "https://example.com/file.pdf"
  },
  {
    title: "Пример: Гистология",
    subject: "Гистология",
    lang: "ru",
    link: "https://example.com/file.pdf"
  }
];

// Список предметов для фильтра
const SUBJECTS = [
  "Физиология",
  "Гистология",
  "Молекулярная биология",
  "Анатомия",
  "Медицинская химия",
  "Сестринское дело"
];
