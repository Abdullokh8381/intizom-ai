export const productsData = [
  {
    id: 1,
    name: "Habit Tracker Ultimate",
    description: "Kunlik odatlarni kuzatish va analitika uchun ilg'or Google Sheets shabloni.",
    image: "/images/habit_tracker.png",
    features: [
      "12 oylik to'liq dashboard",
      "Avtomatik foiz hisoblash",
      "Mobil qurilmalarga moslangan"
    ],
    price: 15,
  },
  {
    id: 2,
    name: "Finance Planner Pro",
    description: "Shaxsiy moliya va byudjetni boshqarish uchun eng qulay yechim.",
    image: "/images/finance_planner.png",
    features: [
      "Kirim-chiqim nazorati",
      "Kategoriyalar bo'yicha hisobot",
      "Toza va minimalist vizual"
    ],
    price: 19,
  },
  {
    id: 3,
    name: "Weekly Task Tracker",
    description: "Haftalik vazifalarni rejalashtirish va ularning bajarilishini nazorat qilish uchun mukammal dushbord.",
    image: "/images/fitness_tracker.png",
    features: [
      "Haftalik vizual reja",
      "Vazifalar holati (Status)",
      "Avtomatik hisobotlar"
    ],
    price: 12,
  },
  {
    id: 4,
    name: "Daily Task Productivity",
    description: "Kunlik unumdorlikni oshirish uchun Eisenhower matritsasi va vazifalar ro'yxati.",
    image: "/images/productivity_hub.png",
    features: [
      "Eisenhower matritsasi",
      "Vaqt sarfi tahlili",
      "Interaktiv boshqaruv"
    ],
    price: 14,
  }
];

export const comboOfferData = {
  originalPrice: 60, // 15 + 19 + 12 + 14 = 60
  discountedPrice: 29,
  title: "Premium Bundle: Barcha 4 ta Shablon",
  description: "Barcha eng ko'p sotilgan Google Sheets shablonlarini 50% dan ortiq chegirma bilan xarid qiling!"
};
