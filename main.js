console.log("Домашнє завдання 14");

/*
 * Завдання 1. Показати префіксний і постфіксний ++ та --.
 * Вивести результат виразу і значення змінної після кожного кроку.
 */

console.log("=== Завдання 1 ===");
let i = 5;
console.log("Початкове i:", i);

let prefixInc = ++i;
console.log("++i -> вираз:", prefixInc, "| i:", i);

let postfixInc = i++;
console.log("i++ -> вираз:", postfixInc, "| i:", i);

let prefixDec = --i;
console.log("--i -> вираз:", prefixDec, "| i:", i);

let postfixDec = i--;
console.log("i-- -> вираз:", postfixDec, "| i:", i);

/*
 * Завдання 2. Почати з myTest = 20 і послідовно показати +=, -=, *=, /=, %=.
 * Після кожної дії вивести нове значення. Для віднімання використати ASCII -=.
 */
console.log("=== Завдання 2 ===");
let myTest = 20;
console.log("Початкове myTest:", myTest);

myTest += 5;
console.log("myTest += 5 ->", myTest);

myTest -= 3;
console.log("myTest -= 3 ->", myTest);

myTest *= 2;
console.log("myTest *= 2 ->", myTest);

myTest /= 4;
console.log("myTest /= 4 ->", myTest);

myTest %= 4;
console.log("myTest %= 4 ->", myTest);

/*
 * Завдання 3. Зберегти Math.PI, округлити 89.279, обчислити 3 ** 5,
 * створити випадкове навчальне ціле число 0..10 включно.
 */
console.log("=== Завдання 3 ===");
const myPi = Math.PI;
const myRound = Math.round(89.279);
const myPow = 3 ** 5;
const myRandom = Math.floor(Math.random() * 11);

console.log({ myPi, myRound, myPow, myRandom });

/*
 * Завдання 4. Створити рядок товару, прибрати крайові пробіли,
 * знайти підрядок та створити опис шаблонним літералом.
 * Додати приклади trim, includes, slice або replaceAll.
 */
console.log("=== Завдання 4 ===");
const rawProductName = "   pro_laptop pro_edition   ";
const normalizedName = rawProductName.trim().replaceAll("pro_", "ultra_");
const position = normalizedName.indexOf("ultra");
const hasWord = normalizedName.includes("edition");
const shortSlice = normalizedName.slice(0, 12);
const description = `Товар: ${normalizedName} (фрагмент: "${shortSlice}")`;

console.log("Початковий рядок:", JSON.stringify(rawProductName));
console.log("Індекс 'ultra':", position);
console.log("Містить 'edition':", hasWord);
console.log("Фінальне повідомлення:", description);

/*
 * Завдання 5. Порівняти результати 0 || 10 і 0 ?? 10.
 */
console.log("=== Завдання 5 ===");
const logicalDefault = 0 || 10;
const nullishDefault = 0 ?? 10;

console.log("0 || 10 =", logicalDefault);
console.log("0 ?? 10 =", nullishDefault);

console.log("=== Завдання 6 ===");

function getRandomInt(min, max) {
  const minCeil = Math.ceil(min);
  const maxFloor = Math.floor(max);
  return Math.floor(Math.random() * (maxFloor - minCeil + 1)) + minCeil;
}

function greetByName(msg, name) {
  return `${msg}, ${name}!`;
}

function sumBigIntegers(a, b) {
  const result = BigInt(a) + BigInt(b);
  return result.toString();
}

// Перевірки викликів
const sampleRandom = getRandomInt(1, 10);
console.log(
  "getRandomInt(1, 10):",
  sampleRandom,
  "| очікується в межах [1..10]:",
  sampleRandom >= 1 && sampleRandom <= 10,
);

const greeting = greetByName("Привіт", "Світ");
console.log(
  'greetByName("Привіт", "Світ"):',
  greeting,
  '| очікується: "Привіт, Світ!"',
);

const bigSum = sumBigIntegers("9007199254740991", "9007199254740991");
console.log(
  "sumBigIntegers(...):",
  bigSum,
  '| очікується: = "18014398509481982":',
  bigSum === "18014398509481982",
);
