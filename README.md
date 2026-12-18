# ts-practice-1 — Введение в TypeScript: типы и настройка проекта

Практическая работа: инициализация TypeScript-проекта, настройка `tsconfig.json`,
базовые типы, типизированные функции, мини-проект «Библиотека» и разбор ошибок
компилятора.

## Структура

```
ts-practice-1/
├── src/
│   ├── index.ts        # часть 2 (базовые типы) + часть 4 («Библиотека»)
│   ├── functions.ts    # часть 3 (типизированные функции и их вызовы)
│   └── library.ts      # мини-проект «Библиотека»: тип Book и функции
├── examples/
│   ├── types-errors.ts     # намеренные ошибки типизации (задания 2.3, 2.4)
│   └── functions-errors.ts # некорректные вызовы функций (задание 3.2)
├── tsconfig.json
├── tsconfig.examples.json
├── package.json
└── README.md
```

## Быстрый старт

```bash
npm install                 # установит typescript (^5.9.3)
npx tsc                     # компиляция src -> dist
node dist/index.js          # вывод мини-проекта «Библиотека»
node dist/functions.js      # вывод вызовов типизированных функций

npm run build               # то же, что npx tsc
npm start                   # то же, что node dist/index.js
npm run functions           # то же, что node dist/functions.js
npm run check-errors        # показать ошибки компилятора (exit code 2)
```

## Часть 1. Создание проекта и tsconfig.json

Команды инициализации (так создавался проект):

```bash
mkdir ts-practice-1
cd ts-practice-1
npm init -y
npm install --save-dev typescript
npx tsc --init
```

Итоговый `tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "esnext",
    "module": "nodenext",
    "strict": true,
    "rootDir": "./src",
    "outDir": "./dist",
    "esModuleInterop": true,
    "forceConsistentCasingInFileNames": true,
    "skipLibCheck": true,
    "verbatimModuleSyntax": false
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"]
}
```

| Опция | Назначение |
|---|---|
| `target: "esnext"` | в какую версию JavaScript компилируется код (esnext — самая свежая) |
| `module: "nodenext"` | модульная система под Node.js |
| `strict: true` | включает все строгие проверки: `strictNullChecks`, `noImplicitAny`, `strictFunctionTypes`, `strictBindCallApply`, `strictPropertyInitialization`, `noImplicitThis`, `useUnknownInCatchVariables`, `alwaysStrict` |
| `rootDir: "./src"` | корневая папка исходников; структура сохраняется в `outDir` |
| `outDir: "./dist"` | папка для скомпилированных `.js` |
| `esModuleInterop` | совместимость с CommonJS-модулями |
| `forceConsistentCasingInFileNames` | строгая проверка регистра в путях импортов |
| `skipLibCheck` | не проверять типы библиотек из `node_modules` |
| `verbatimModuleSyntax: false` | разрешает обычные `import`/`export` и удалять неиспользуемые импорты типов; при `true` синтаксис импорта передавался бы в JS без изменений |
| `include` / `exclude` | какие файлы компилировать и какие папки игнорировать |

`examples/` намеренно не входит в `tsconfig.json` — там лежат файлы с ошибками, которые
демонстрируются отдельной конфигурацией `tsconfig.examples.json` (`npm run check-errors`).

## Часть 2. Базовые типы

### 2.1. Пять базовых типов (`src/index.ts`)

```ts
let studentName: string = "Анна";
let studentAge: number = 20;
let isEnrolled: boolean = true;
let middleName: null = null;
let hobby: undefined = undefined;
```

### 2.2. Вывод типов

| Код | Тип, выведенный компилятором |
|---|---|
| `let city = "Москва";` | `string` |
| `let population = 12_000_000;` | `number` |
| `let isCapital = true;` | `boolean` |

В VS Code тип видно при наведении курсора на переменную.

### 2.3. Намеренные ошибки типизации

`examples/types-errors.ts`:

```ts
let title: string = "Книга";
title = 123;          // TS2322

let pages: number = 300;
pages = "много";      // TS2322

let isRead: boolean = false;
isRead = 1;           // TS2322
```

Реальный вывод `npx tsc -p tsconfig.examples.json`:

```
examples/functions-errors.ts(20,13): error TS2345: Argument of type 'string' is not assignable to parameter of type 'number'.
examples/functions-errors.ts(21,1): error TS2554: Expected 3 arguments, but got 2.
examples/functions-errors.ts(22,12): error TS2345: Argument of type 'number' is not assignable to parameter of type 'string'.
examples/types-errors.ts(9,1): error TS2322: Type 'number' is not assignable to type 'string'.
examples/types-errors.ts(13,1): error TS2322: Type 'string' is not assignable to type 'number'.
examples/types-errors.ts(17,1): error TS2322: Type 'number' is not assignable to type 'boolean'.
examples/types-errors.ts(20,5): error TS2322: Type 'null' is not assignable to type 'string'.
```

Исправления: присваивать значения того же типа (`title = "Другая книга"`), либо явно
расширить тип (`let title: string | number`), либо привести значение
(`title = String(123)`). В рабочем коде (`src/index.ts`) ошибок нет.

### 2.4. `strict: true` и `null`

```ts
let userName: string = null; // TS2322: Type 'null' is not assignable to type 'string'.
```

При `strict: true` включён `strictNullChecks`: `null` и `undefined` — отдельные типы,
которые нельзя присвоить `string`/`number`/`boolean`. Правильно:

```ts
let userName: string | null = null;      // объединение типов
let userName2: string = "";              // пустая строка
let userName3: string | undefined = undefined;
```

## Часть 3. Типизированные функции

### 3.1. Функции (`src/functions.ts`)

```ts
function formatPrice(value: number): string {
  return value.toLocaleString("ru-RU", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }) + " ₽";
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

function logMessage(message: string): void {
  console.log(message);
}

function repeat(text: string, times: number = 2): string {
  return text.repeat(times);
}

function describeUser(name: string, age?: number): string {
  if (age !== undefined) {
    return `${name}, возраст: ${age}`;
  }
  return name;
}
```

### 3.2. Вызовы

Корректные (вывод `node dist/functions.js`):

```
1 234,50 ₽
10
Привет
abcabc
Иван
Иван, возраст: 25
undefined
```

Некорректные (`examples/functions-errors.ts`) и сообщения компилятора:

| Вызов | Сообщение |
|---|---|
| `formatPrice("100")` | `Argument of type 'string' is not assignable to parameter of type 'number'.` |
| `clamp(5, 0)` | `Expected 3 arguments, but got 2.` |
| `logMessage(123)` | `Argument of type 'number' is not assignable to parameter of type 'string'.` |

Исправления: передавать аргументы нужного типа (`formatPrice(100)`), добавить
недостающий аргумент (`clamp(5, 0, 10)`) или сделать параметр необязательным/дефолтным
(`function clamp(value: number, min: number, max: number = 10): number`).

### 3.3. `void` и `undefined`

- `void` — функция ничего не возвращает (побочный эффект); результат нельзя использовать.
- `undefined` — конкретное значение; функция с типом `undefined` обязана явно вернуть
  `undefined`.

```ts
function logMessage(msg: string): void {
  console.log(msg);
}

function returnUndefined(): undefined {
  return undefined;
}
```

## Часть 4. Мини-проект «Библиотека»

### 4.1. `src/library.ts`

```ts
export type Book = {
  title: string;
  author: string;
  year: number;
  isRead: boolean;
};

export function createBook(title: string, author: string, year: number): Book {
  return { title, author, year, isRead: false };
}

export function markAsRead(book: Book): Book {
  return { ...book, isRead: true };
}

export function getBookInfo(book: Book): string {
  const status = book.isRead ? "прочитана" : "не прочитана";
  return `«${book.title}», ${book.author}, ${book.year} — ${status}`;
}

export function countReadBooks(books: Book[]): number {
  return books.filter((book) => book.isRead).length;
}
```

### 4.2. `src/index.ts`

```ts
import { createBook, markAsRead, getBookInfo, countReadBooks } from "./library";

const books = [
  createBook("1984", "Джордж Оруэлл", 1949),
  createBook("Мастер и Маргарита", "Михаил Булгаков", 1967),
  createBook("Преступление и наказание", "Фёдор Достоевский", 1866),
];

if (books[0] && books[2]) {
  books[0] = markAsRead(books[0]);
  books[2] = markAsRead(books[2]);
}

books.forEach((book) => console.log(getBookInfo(book)));
console.log(`Прочитано книг: ${countReadBooks(books)}`);
```

### 4.3. Результат

```
«1984», Джордж Оруэлл, 1949 — прочитана
«Мастер и Маргарита», Михаил Булгаков, 1967 — не прочитана
«Преступление и наказание», Фёдор Достоевский, 1866 — прочитана
Прочитано книг: 2
```

Совпадает с ожидаемым выводом методички.

## Часть 5. Анализ ошибок компилятора

| Код | Ошибка | Причина и исправление |
|---|---|---|
| A | `Type 'string' is not assignable to type 'number'.` | `count` выведен как `number` (или объявлен `: number`); присвоение строки недопустимо. Исправление: `count = 10;` или расширить тип объектом: `let count: number | string = 5;`. |
| B | `Expected 2 arguments, but got 1.` | `add` требует два аргумента. Исправление: `add(2, 3);` или сделать параметр необязательным/дефолтным: `function add(x: number, y: number = 0): number`. |
| C | `Type 'null' is not assignable to type 'string'.` | При `strictNullChecks` `null` не входит в `string`. Исправление: `let name: string | null = null;` или `let name: string = "";`. |
| D | `A function whose declared type is neither 'void' nor 'any' must return a value.` | Функция объявлена с возвращаемым типом `string`, но ничего не возвращает. Исправление: добавить `return "Привет, " + name;` или изменить тип на `void`. |

## Часть 6. Ответы на вопросы для самопроверки

1. **Что такое статическая типизация и какие преимущества она даёт?**
   Тип переменной известен компилятору и проверяется до выполнения программы. Ошибки
   типов видны сразу при компиляции, а не в рантайме; код становится самодокументируемым;
   IDE подсказывает свойства и методы; рефакторинг безопаснее.

2. **Что такое вывод типов? Когда лучше указывать аннотацию явно?**
   Компилятор сам определяет тип по начальному значению (`let city = "Москва"` → `string`).
   Аннотацию стоит писать для параметров и возвращаемых значений функций, публичных
   API, переменных без начального значения, объединений (`string | null`), пустых
   массивов (`let items: string[] = []`) и когда тип неочевиден из кода.

3. **За что отвечает `"strict": true`?**
   Включает семейство строгих проверок: `strictNullChecks`, `noImplicitAny`,
   `strictFunctionTypes`, `strictBindCallApply`, `strictPropertyInitialization`,
   `noImplicitThis`, `useUnknownInCatchVariables`, `alwaysStrict`.

4. **Как скомпилировать проект и запустить результат?**
   `npx tsc` (или `npm run build`), затем `node dist/index.js` (или `npm start`).
   Для второго файла — `node dist/functions.js`.

5. **Почему `null` нельзя присвоить переменной типа `string` при `strictNullChecks`? Как правильно?**
   `strictNullChecks` делает `null` и `undefined` отдельными типами, не входящими в
   `string`. Правильно: `let s: string | null = null;` или `let s: string = "";`.

6. **Чем `void` отличается от `undefined` в контексте возвращаемого типа функции?**
   `void` означает отсутствие возвращаемого значения (функция может ничего не возвращать,
   результат использовать нельзя). `undefined` — вполне определённый тип: функция обязана
   явно вернуть `undefined`.

7. **Какую роль играют опции `rootDir` и `outDir` в `tsconfig.json`?**
   `rootDir` задаёт корень исходников — относительно него сохраняется структура каталогов
   в сборке; `outDir` указывает, куда складывать `.js`-файлы (иначе они окажутся рядом с
   исходниками). В проекте: `rootDir: "./src"`, `outDir: "./dist"`.

## Источники

- Официальная документация TypeScript — https://www.typescriptlang.org/docs/
- TypeScript Handbook — https://www.typescriptlang.org/docs/handbook/intro.html
- Руководство по tsconfig.json — https://www.typescriptlang.org/tsconfig
- Документация Node.js — https://nodejs.org/docs/latest/api/
- MDN Web Docs: JavaScript — https://developer.mozilla.org/ru/docs/Web/JavaScript
