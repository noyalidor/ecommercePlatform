# חנות ספרים

פרויקט גמר במסלול טכנאי מוסמך. חנות ספרים עם קטלוג, חיפוש, סל קניות, הזמנות, התחברות ומסכי ניהול.

הממשק כתוב ב-React ו-TypeScript. השרת כתוב ב-NestJS ו-TypeScript, והנתונים נשמרים ב-PostgreSQL.

## מבנה

- `store-frontend` — ממשק החנות
- `store-backend` — שרת ה-API
- `migrations` — סכמת המסד ונתוני הדוגמה להרצה משולבת
- `DDL.sql` — הסכמה המקורית להרצה מקומית נפרדת

## הרצה מקומית

צריך Node.js ו-PostgreSQL.

1. ליצור מסד נתונים, ולהגדיר `DATABASE_URL` לחיבור אליו.
2. לבנות ולהריץ את האפליקציה מהשורש:

```bash
npm run build
npm start
```

השרת מגיש גם את הממשק וגם את ה-API. ברירת המחדל היא פורט `43127`.

אפשר גם להריץ את שני החלקים בנפרד, כמו בפיתוח המקורי:

1. להעתיק את `store-backend/.env.example` אל `store-backend/.env` ולמלא את הערכים. אין לשמור את קובץ `.env` ב-Git.
2. להריץ את השרת מתוך `store-backend` עם `npm run start:dev`.
3. להריץ את הממשק מתוך `store-frontend` עם `npm run dev`.

כניסה עם Google זמינה רק כשמוגדרים `GOOGLE_CLIENT_ID` ו-`GOOGLE_CLIENT_SECRET`.
