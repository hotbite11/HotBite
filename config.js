/* ====== რესტორანი: Hot Bite ====== */
window.SITE = {
  name: { ka: "ჰოთ ბაითი", en: "Hot Bite", ru: "Hot Bite" },
  logo: "assets/logo.webp",
  phone: "595 52 55 67",
  currency: "₾",

  // Google Apps Script (მენიუს JSON)
  sheetUrl: "https://script.google.com/macros/s/AKfycbxpg0ph89MQcKOjvJMBwlFH6N719dsqkNtaVBVn28StI3A0fR67RK7zJeS8ARlIyk8U/exec",

  langs: ["ka", "en", "ru"],
  defaultLang: "ka",

  // ცარიელია = ავტომატურად აიღებს მენიუს პირველ 8 ფოტოს
  slides: [],

  theme: {},

  // lede და story ცარიელია — ამ ტექსტების გარეშე გვერდზე არ გამოჩნდება
  about: {
    ka: {
      eyebrow: "ჩვენ შესახებ",
      title: "კეთილი იყოს თქვენი მობრძანება — {name}",
      lede: "",
      story: "",
      address: "გიორგი მაზნიაშვილის ქ. 44, ბათუმი 6000, აჭარა, საქართველო",
      hours: [
        ["ორშაბათი", "00:00 – 23:59"],
        ["სამშაბათი", "00:00 – 23:59"],
        ["ოთხშაბათი", "00:00 – 23:59"],
        ["ხუთშაბათი", "00:00 – 23:59"],
        ["პარასკევი", "00:00 – 23:59"],
        ["შაბათი", "00:00 – 23:59"],
        ["კვირა", "00:00 – 22:59, 23:00 – 23:59"]
      ]
    },
    en: {
      eyebrow: "About Us",
      title: "Welcome to {name}",
      lede: "",
      story: "",
      address: "44 Giorgi Mazniashvili St, Batumi 6000, Adjara, Georgia",
      hours: [
        ["Monday", "00:00 – 23:59"],
        ["Tuesday", "00:00 – 23:59"],
        ["Wednesday", "00:00 – 23:59"],
        ["Thursday", "00:00 – 23:59"],
        ["Friday", "00:00 – 23:59"],
        ["Saturday", "00:00 – 23:59"],
        ["Sunday", "00:00 – 22:59, 23:00 – 23:59"]
      ]
    },
    ru: {
      eyebrow: "О нас",
      title: "Добро пожаловать в {name}",
      lede: "",
      story: "",
      address: "ул. Гиорги Мазниашвили 44, Батуми 6000, Аджария, Грузия",
      hours: [
        ["Понедельник", "00:00 – 23:59"],
        ["Вторник", "00:00 – 23:59"],
        ["Среда", "00:00 – 23:59"],
        ["Четверг", "00:00 – 23:59"],
        ["Пятница", "00:00 – 23:59"],
        ["Суббота", "00:00 – 23:59"],
        ["Воскресенье", "00:00 – 22:59, 23:00 – 23:59"]
      ]
    }
  }
};
