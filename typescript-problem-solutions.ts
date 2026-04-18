function printProblem(problemTitle: string, result: unknown): void {
  console.log(`${problemTitle}:`, result);
}

// 1) Reverse a String
function reverseString(text: string): string {
  return text.split("").reverse().join("");
}

printProblem("1) Reverse a String", reverseString("abcde"));

// 2) FizzBuzz
function fizzBuzz(n: number): string[] {
  const result: string[] = [];

  for (let i = 1; i <= n; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      result.push("FizzBuzz");
    } else if (i % 3 === 0) {
      result.push("Fizz");
    } else if (i % 5 === 0) {
      result.push("Buzz");
    } else {
      result.push(i.toString());
    }
  }

  return result;
}

printProblem("2) FizzBuzz", fizzBuzz(15));

// 3) Find the Largest Number in an Array
function findLargest(nums: number[]): number {
  let largest = nums[0];

  for (let i = 1; i < nums.length; i++) {
    if (nums[i] > largest) {
      largest = nums[i];
    }
  }

  return largest;
}

printProblem(
  "3) Find the Largest Number in an Array",
  findLargest([3, 7, 2, 9, 5]),
);

// 4) Check for Palindrome
function isPalindrome(text: string): boolean {
  const normalizedText = text.toLowerCase().replace(/[^a-z0-9]/g, "");
  const reversedText = normalizedText.split("").reverse().join("");

  return normalizedText === reversedText;
}

printProblem("4) Check for Palindrome", isPalindrome("racecar"));

// 5) Sum of Array Elements
function sumArray(numbers: number[]): number {
  let total = 0;

  for (const number of numbers) {
    total += number;
  }

  return total;
}

printProblem("5) Sum of Array Elements", sumArray([1, 2, 3, 4]));

// 6) Count Vowels
function countVowels(text: string): number {
  const vowels = "aeiou";
  let vowelCount = 0;

  for (const character of text.toLowerCase()) {
    if (vowels.includes(character)) {
      vowelCount++;
    }
  }

  return vowelCount;
}

printProblem("6) Count Vowels", countVowels("TypeScript"));

// 7) Factorial Calculation
function factorial(number: number): number {
  let result = 1;

  for (let currentNumber = 1; currentNumber <= number; currentNumber++) {
    result *= currentNumber;
  }

  return result;
}

printProblem("7) Factorial Calculation", factorial(5));

// 8) Even or Odd List
function getEvenNumbers(numbers: number[]): number[] {
  const evenNumbers: number[] = [];

  for (const number of numbers) {
    if (number % 2 === 0) {
      evenNumbers.push(number);
    }
  }

  return evenNumbers;
}

printProblem("8) Even or Odd List", getEvenNumbers([1, 2, 3, 4, 5, 6]));

// 9) Fibonacci Sequence
function fibonacci(length: number): number[] {
  if (length === 1) return [0];
  if (length === 2) return [0, 1];

  const sequence: number[] = [0, 1];

  for (let i = 2; i < length; i++) {
    const next = sequence[i - 1] + sequence[i - 2];
    sequence.push(next);
  }

  return sequence;
}

printProblem("9) Fibonacci Sequence", fibonacci(7));

// 10) Find the Minimum in an Array
function findMinimum(numbers: number[]): number {
  let smallestNumber = numbers[0];

  for (let index = 1; index < numbers.length; index++) {
    if (numbers[index] < smallestNumber) {
      smallestNumber = numbers[index];
    }
  }

  return smallestNumber;
}

printProblem("10) Find the Minimum in an Array", findMinimum([5, 2, 8, 1, 9]));

// 11) Multiplication Table
function multiplicationTable(number: number): string[] {
  const table: string[] = [];

  for (let multiplier = 1; multiplier <= 10; multiplier++) {
    table.push(`${number} x ${multiplier} = ${number * multiplier}`);
  }

  return table;
}

printProblem("11) Multiplication Table", multiplicationTable(5));

// 12) Check Prime Number
function isPrime(n: number): boolean {
  if (n < 2) return false;

  for (let i = 2; i * i <= n; i++) {
    if (n % i === 0) {
      return false;
    }
  }

  return true;
}
printProblem("12) Check Prime Number", isPrime(97));

// 13) Remove Duplicates from a List
function removeDuplicates(numbers: number[]): number[] {
  const uniqueNumbers: number[] = [];

  for (const number of numbers) {
    if (!uniqueNumbers.includes(number)) {
      uniqueNumbers.push(number);
    }
  }

  return uniqueNumbers;
}

printProblem(
  "13) Remove Duplicates from a List",
  removeDuplicates([1, 2, 2, 3, 1, 4]),
);

// 14) Convert Celsius to Fahrenheit
function celsiusToFahrenheit(celsius: number): number {
  return (celsius * 9) / 5 + 32;
}

printProblem("14) Convert Celsius to Fahrenheit", celsiusToFahrenheit(25));

// 15) Count Occurrences of a Character
function countCharacter(text: string, targetCharacter: string): number {
  let matchCount = 0;

  for (const character of text) {
    if (character === targetCharacter) {
      matchCount++;
    }
  }

  return matchCount;
}

printProblem(
  "15) Count Occurrences of a Character",
  countCharacter("mississippi", "s"),
);
