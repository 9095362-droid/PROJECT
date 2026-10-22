const books = [
  {
    code: 1,
    name: "משנה ברורה",
    category: "הלכה",
    price: 120,
    isBorrowed: false,
    questions: ["האם מותר ללמוד ספר זה בדרכים?"],
    borrowReturnHistory: [
      { borrowDate: "2024-01-01", returnDate: "2024-01-10" }
    ],
    borrowUserHistory: [
      { borrowDate: "2024-01-01", userCode: 101 }
    ]
  },
  {
    code: 2,
    name: "חפץ חיים",
    category: "מוסר",
    price: 45,
    isBorrowed: true,
    questions: [],
    borrowReturnHistory: [],
    borrowUserHistory: [
      { borrowDate: "2024-02-01", userCode: 102 }
    ]
  }
];

const users = [
  { code: 101, name: "ישראל ישראלי" },
  { code: 102, name: "משה כהן" }
];

module.exports = { books, users };