# חנות ספרים

פרויקט גמר במסלול טכנאי מוסמך. זהו הקוד הקיים של חנות הספרים, כנקודת התחלה להרחבה.

המערכת כוללת חנות, חיפוש, סל קניות, הזמנות, כתובות, התחברות, כניסה עם Google, ומסכי ניהול למנהל.

## מבנה

- `store-frontend` — ממשק React ו-TypeScript
- `store-backend` — שרת NestJS ו-TypeScript
- `DDL.sql` — סכמת PostgreSQL ונתוני דוגמה

## הרצה מקומית

צריך Node.js ו-PostgreSQL.

1. ליצור מסד נתונים בשם `bookstoreDB` וסכמה בשם `bookstore`, ואז להריץ את `DDL.sql`.
2. להעתיק את `store-backend/.env.example` אל `store-backend/.env` ולמלא את הערכים. אין לשמור את קובץ `.env` ב-Git.
3. להריץ את השרת:

```bash
cd store-backend
npm install
npm run start:dev
```

4. להריץ את הממשק:

```bash
cd store-frontend
npm install
npm run dev
```

השרת רץ בכתובת `http://localhost:3000`, והממשק בכתובת `http://localhost:5173`.
