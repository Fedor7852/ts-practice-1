import { createBook, markAsRead, getBookInfo, countReadBooks } from "./library";

// ============================================================================
// Часть 2. Базовые типы
// ============================================================================

// Задание 2.1. Пять базовых типов с явной аннотацией
let studentName: string = "Анна";
let studentAge: number = 20;
let isEnrolled: boolean = true;
let middleName: null = null;
let hobby: undefined = undefined;

// Задание 2.2. Вывод типов (type inference): аннотации нет,
// компилятор сам определяет тип по начальному значению.
let city = "Москва"; // string
let population = 12_000_000; // number
let isCapital = true; // boolean

// Задание 2.4. При strict: true (strictNullChecks) так писать нельзя:
//   let userName: string = null; // TS2322: Type 'null' is not assignable to type 'string'
// Правильный вариант — объединение типов:
let userName: string | null = null;

// ============================================================================
// Часть 4. Мини-проект «Библиотека»
// ============================================================================

const books = [
  createBook("1984", "Джордж Оруэлл", 1949),
  createBook("Мастер и Маргарита", "Михаил Булгаков", 1967),
  createBook("Преступление и наказание", "Фёдор Достоевский", 1866),
];

// Отмечаем прочитанными первую и третью книги
if (books[0] && books[2]) {
  books[0] = markAsRead(books[0]);
  books[2] = markAsRead(books[2]);
}

books.forEach((book) => console.log(getBookInfo(book)));
console.log(`Прочитано книг: ${countReadBooks(books)}`);

// Переменные из части 2 намеренно не используются в выводе —
// они нужны только для демонстрации типов.
void studentName;
void studentAge;
void isEnrolled;
void middleName;
void hobby;
void city;
void population;
void isCapital;
void userName;
