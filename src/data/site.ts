// Facts only from veon/client.json (company.contacts, products_services, C-B001…C-B009).

export const contacts = {
  sales: { href: "tel:+380673504881", text: "(067) 350 48 81" },
  salesCity: { href: "tel:+380352254527", text: "(0352) 25-45-27" },
  reception: { href: "tel:+380673504878", text: "(067) 350 48 78" },
  email: "office@ternopilbud.com",
  address: "просп. Степана Бандери, 38, Тернопіль",
  postcode: "46002",
  hours: "Пн–Пт 08:00–18:00",
  facebook: "https://www.facebook.com/Ternopilbud/",
  map: "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("просп. Степана Бандери, 38, Тернопіль, 46002"),
};

export const nav = [
  { id: "kompleksy", label: "Комплекси" },
  { id: "pid-vyplatu", label: "Під виплату" },
  { id: "istoriya", label: "Історія" },
  { id: "dokumenty", label: "Документи" },
  { id: "kontakty", label: "Контакти" },
];

export type State = "done" | "build" | "ask";

export interface Complex {
  name: string;
  district?: string;
  price?: string;
  state: State;
  stateText: string;
  note?: string;
  flats: string;
  img: string;
}

// Order: введено → будується (за зростанням ціни) → стан уточнюйте.
export const complexes: Complex[] = [
  { name: "ЖК вул. С. Стадникової, 40а", district: "Оболоня", price: "27 900", state: "done", stateText: "Введено 30 грудня 2020", flats: "40–77", img: "stadnykovoi" },
  { name: "ЖК вул. Володимира Великого", district: "Північний", price: "42 700", state: "done", stateText: "Поз. 65 введена", flats: "38–84", img: "velykogo" },
  { name: "ЖК вул. Микулинецька, 101а", district: "Південний", price: "35 900", state: "build", stateText: "Будується", flats: "32–79", img: "mykulynetska" },
  { name: "ЖК вул. Гайова", district: "Оболоня", price: "39 600", state: "build", stateText: "Будується", flats: "44–89", img: "haiova" },
  { name: "ЖК вул. Тролейбусна, 4", district: "Дружба", price: "39 600", state: "build", stateText: "Будується", flats: "32–92", img: "troleibusna" },
  { name: "ЖК вул. Київська – Тарнавського", district: "Сонячний", price: "42 700", state: "build", stateText: "Будується", flats: "37–88", img: "kyivska" },
  { name: "ЖК Галицька, 9", price: "42 700", state: "build", stateText: "Будується", flats: "39–75", img: "halytska-9" },
  { name: "ЖК вул. Глибока, 19", district: "Східний", price: "48 400", state: "build", stateText: "Будується", flats: "39–93", img: "hlyboka" },
  { name: "Ж/будинок пр. Злуки, 25", district: "Сонячний", price: "39 600", state: "ask", stateText: "Стан уточнюйте", note: "з торгово-офісним приміщенням", flats: "34–81", img: "zluky" },
  { name: "ЖК вул. Галицька, 7а", district: "Старий Парк", state: "ask", stateText: "Стан уточнюйте", flats: "43–108", img: "halytska-7a" },
];

// History row: brick length = years until the next milestone (to 2026).
export const milestones = [
  { year: 1944, span: 47, text: "Трест заснований для відновлення зруйнованого війною Тернополя: житло, лікарні, заводи." },
  { year: 1991, span: 10, text: "З незалежності України — переважно житло й комунальна сфера міста." },
  { year: 2001, span: 4, text: "Компанію очолив Василь Йосипович Лило." },
  { year: 2005, span: 12, text: "Запрацював завод металопластикових вікон Viknar’off." },
  { year: 2017, span: 9, text: "Запрацював GazoBET — завод газобетонних блоків." },
];
