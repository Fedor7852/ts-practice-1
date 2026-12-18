// ============================================================================
// Задание 3.2: некорректные вызовы типизированных функций.
// Файл не входит в основной tsconfig — он компилируется отдельно:
//   npx tsc -p tsconfig.examples.json
// ============================================================================

function formatPrice(value: number): string {
  return value.toLocaleString("ru-RU") + " ₽";
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

function logMessage(message: string): void {
  console.log(message);
}

// Некорректные вызовы
formatPrice("100"); // Argument of type 'string' is not assignable to parameter of type 'number'.
clamp(5, 0); // Expected 3 arguments, but got 2.
logMessage(123); // Argument of type 'number' is not assignable to parameter of type 'string'.

// Корректные вызовы (раскомментировать после исправления):
// formatPrice(100);
// clamp(5, 0, 10);
// logMessage("Привет");
