// ============================================================================
// Задания 2.3 и 2.4: намеренные ошибки типизации.
// Файл не входит в основной tsconfig — он компилируется отдельно:
//   npx tsc -p tsconfig.examples.json
// ============================================================================

// Ошибка 1: присвоение числа строковой переменной
let title: string = "Книга";
title = 123; // TS2322: Type 'number' is not assignable to type 'string'.

// Ошибка 2: присвоение строки числовой переменной
let pages: number = 300;
pages = "много"; // TS2322: Type 'string' is not assignable to type 'number'.

// Ошибка 3: присвоение числа булевой переменной
let isRead: boolean = false;
isRead = 1; // TS2322: Type 'number' is not assignable to type 'boolean'.

// Задание 2.4: при strict: true включён strictNullChecks
let userName: string = null; // TS2322: Type 'null' is not assignable to type 'string'.

// Исправленные варианты (раскомментировать после исправления):
// let fixedTitle: string = "Книга";
// fixedTitle = "Другая книга";
// let fixedPages: number = 300;
// fixedPages = 350;
// let fixedIsRead: boolean = false;
// fixedIsRead = true;
// let fixedUserName: string | null = null;
