const BOOKS = [
  {
    title: "Адайбаев — Анатомия, 1 том",
    subject: "Анатомия",
    author: "Адайбаев",
    lang: "kz",
    link: "https://drive.google.com/uc?export=download&id=1WMjN3rHs1thgDuRA61pAgqEZ3o_ai2KD"
  },
  {
    title: "Адайбаев — Анатомия, 2 том",
    subject: "Анатомия",
    author: "Адайбаев",
    lang: "kz",
    link: "https://drive.google.com/uc?export=download&id=1gIugOuvd4PQ27bkg24-cQVVglaVT_CJY"
  },
  {
    title: "Атлас Неттера (Netter)",
    subject: "Анатомия",
    author: "Неттер (Netter)",
    lang: "en",
    link: "https://drive.google.com/uc?export=download&id=1UbcW2RMYvfluDTh6ibnJiQjWWPffWeA2"
  },
  {
    title: "Аубакиров — Анатомия, 1 том",
    subject: "Анатомия",
    author: "Аубакиров",
    lang: "kz",
    link: "https://drive.google.com/uc?export=download&id=1-DSG6vk2W3Top15lR4CS94iEdgNylWUm"
  },
  {
    title: "Аубакиров — Анатомия, 2 том",
    subject: "Анатомия",
    author: "Аубакиров",
    lang: "kz",
    link: "https://drive.google.com/uc?export=download&id=19w6gs_lAG-saOksL1OWYee7FYNpR_WX7"
  },
  {
    title: "Аубакиров — Анатомия, 3 том",
    subject: "Анатомия",
    author: "Аубакиров",
    lang: "kz",
    link: "https://drive.google.com/uc?export=download&id=17qGOAiFYjEgRHWaICFBqCcfF7B7Fx-Az"
  },
  {
    title: "Аубакиров — Анатомия, 4 том",
    subject: "Анатомия",
    author: "Аубакиров",
    lang: "kz",
    link: "https://drive.google.com/uc?export=download&id=1obR_LkDOxxew-LzqfhZ1nxTs7TavgJ8g"
  },
  {
    title: "Досаев — Анатомия",
    subject: "Анатомия",
    author: "Досаев",
    lang: "kz",
    link: "https://drive.google.com/uc?export=download&id=1yx2P6WcdB5iTfa9vZ5Lkao7fW0ADpBF1"
  },
  {
    title: "Колесников — Анатомия, 1 том",
    subject: "Анатомия",
    author: "Колесников",
    lang: "ru",
    link: "https://drive.google.com/uc?export=download&id=10vzFogYLqJ2EEfE45LZ7pefLDGkZXBMO"
  },
  {
    title: "Колесников — Анатомия, 2 том",
    subject: "Анатомия",
    author: "Колесников",
    lang: "ru",
    link: "https://drive.google.com/uc?export=download&id=1WpGc-xk6Jd0P7BKKxEJeoFcYe3RhM2pJ"
  },
  {
    title: "Колесников — Анатомия, 3 том",
    subject: "Анатомия",
    author: "Колесников",
    lang: "ru",
    link: "https://drive.google.com/uc?export=download&id=1svzTb7j5RqQ4YiQetak0whVPjYO8JfMJ"
  },
  {
    title: "Ракишев — Анатомия, 1 том",
    subject: "Анатомия",
    author: "Ракишев",
    lang: "kz",
    link: "https://drive.google.com/uc?export=download&id=1B6rCHzxLZc_xQnaMI9NEULjyH7SQfDT9"
  },
  {
    title: "Ракишев — Анатомия, 2 том",
    subject: "Анатомия",
    author: "Ракишев",
    lang: "kz",
    link: "https://drive.google.com/uc?export=download&id=1ITNyVdNeQXHXDJRIiAURX_qVRl-naHwB"
  },
  {
    title: "Ракишев — Анатомия, 3 том",
    subject: "Анатомия",
    author: "Ракишев",
    lang: "kz",
    link: "https://drive.google.com/uc?export=download&id=14smcRJLKKe43T4FHg1V3fHLTylsZkzYp"
  },
  {
    title: "Синельников — Атлас анатомии, 1 том",
    subject: "Анатомия",
    author: "Синельников",
    lang: "ru",
    link: "https://drive.google.com/uc?export=download&id=18mGGDH-K398kpsaZwBy_u6qgHbSlHiYP"
  },
  {
    title: "Синельников — Атлас анатомии, 2 том",
    subject: "Анатомия",
    author: "Синельников",
    lang: "ru",
    link: "https://drive.google.com/uc?export=download&id=1yfT-TYUNu-70wdpYr57VShypoknmE3QI"
  },
  {
    title: "Синельников — Атлас анатомии, 3 том",
    subject: "Анатомия",
    author: "Синельников",
    lang: "ru",
    link: "https://drive.google.com/uc?export=download&id=1kW0QaosR_htT4Gs3cMR9SLhnoOWw4C1b"
  },
  {
    title: "Синельников — Атлас анатомии, 4 том",
    subject: "Анатомия",
    author: "Синельников",
    lang: "ru",
    link: "https://drive.google.com/uc?export=download&id=1hOc7U7Kwv3Yp5mTl9uDyvJ3SHEKd0hmB"
  },
  {
    title: "Gray's Atlas of Anatomy (2015)",
    subject: "Анатомия",
    author: "Drake (Gray's)",
    lang: "en",
    link: "https://drive.google.com/uc?export=download&id=1mSHXggBXq770X2RNs6FFxGzvQbGf_rBp"
  }
];

const SUBJECTS = [
  "Физиология",
  "Гистология",
  "Молекулярная биология",
  "Анатомия",
  "Медицинская химия",
  "Сестринское дело"
];
