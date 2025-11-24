import { 
  type Player, 
  type InsertPlayer, 
  type Challenge, 
  type InsertChallenge,
  type Progress,
  type InsertProgress 
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Player operations
  getPlayer(id: string): Promise<Player | undefined>;
  getPlayerByUsername(username: string): Promise<Player | undefined>;
  createPlayer(player: InsertPlayer): Promise<Player>;
  updatePlayer(id: string, updates: Partial<Player>): Promise<Player | undefined>;
  
  // Challenge operations
  getAllChallenges(): Promise<Challenge[]>;
  getChallenge(id: string): Promise<Challenge | undefined>;
  createChallenge(challenge: InsertChallenge): Promise<Challenge>;
  
  // Progress operations
  getPlayerProgress(playerId: string): Promise<Progress[]>;
  getChallengeProgress(playerId: string, challengeId: string): Promise<Progress | undefined>;
  createProgress(data: InsertProgress): Promise<Progress>;
  updateProgress(playerId: string, challengeId: string, updates: Partial<Progress>): Promise<Progress>;
}

export class MemStorage implements IStorage {
  private players: Map<string, Player>;
  private challenges: Map<string, Challenge>;
  private progress: Map<string, Progress>;

  constructor() {
    this.players = new Map();
    this.challenges = new Map();
    this.progress = new Map();
    this.initializeChallenges();
  }

  private initializeChallenges() {
    const defaultChallenges: Challenge[] = [
      {
        id: "hello-world",
        title: "Привет, мир!",
        description: "Создайте функцию, которая возвращает строку 'Hello, World!'",
        difficulty: "easy",
        xpReward: 50,
        coinReward: 25,
        timeLimit: 300,
        starterCode: "function hello() {\n  // Ваш код здесь\n}",
        solution: "function hello() {\n  return 'Hello, World!';\n}",
        testCases: JSON.stringify([
          { name: "Возвращает правильную строку", input: [], expected: "Hello, World!" }
        ]),
        requirements: [
          "Функция должна называться hello",
          "Возвращает строку 'Hello, World!'",
          "Не принимает параметров"
        ],
        hints: [
          "Используйте return для возврата значения",
          "Строки в JavaScript пишутся в кавычках"
        ],
        order: 1
      },
      {
        id: "sum-numbers",
        title: "Сумма чисел",
        description: "Напишите функцию, которая принимает два числа и возвращает их сумму",
        difficulty: "easy",
        xpReward: 50,
        coinReward: 25,
        timeLimit: 300,
        starterCode: "function sum(a, b) {\n  // Ваш код здесь\n}",
        solution: "function sum(a, b) {\n  return a + b;\n}",
        testCases: JSON.stringify([
          { name: "sum(2, 3) = 5", input: [2, 3], expected: 5 },
          { name: "sum(0, 0) = 0", input: [0, 0], expected: 0 },
          { name: "sum(-1, 1) = 0", input: [-1, 1], expected: 0 },
          { name: "sum(100, 50) = 150", input: [100, 50], expected: 150 }
        ]),
        requirements: [
          "Функция должна называться sum",
          "Принимает два параметра: a и b",
          "Возвращает сумму a и b"
        ],
        hints: [
          "Используйте оператор + для сложения",
          "Не забудьте вернуть результат с помощью return"
        ],
        order: 2
      },
      {
        id: "is-even",
        title: "Чётное или нечётное",
        description: "Создайте функцию, которая определяет, является ли число чётным",
        difficulty: "easy",
        xpReward: 75,
        coinReward: 30,
        timeLimit: 480,
        starterCode: "function isEven(num) {\n  // Ваш код здесь\n}",
        solution: "function isEven(num) {\n  return num % 2 === 0;\n}",
        testCases: JSON.stringify([
          { name: "isEven(4) = true", input: [4], expected: true },
          { name: "isEven(7) = false", input: [7], expected: false },
          { name: "isEven(0) = true", input: [0], expected: true },
          { name: "isEven(-2) = true", input: [-2], expected: true }
        ]),
        requirements: [
          "Функция должна называться isEven",
          "Принимает один параметр: num",
          "Возвращает true если число чётное, false если нечётное"
        ],
        hints: [
          "Используйте оператор остатка от деления %",
          "Чётное число делится на 2 без остатка"
        ],
        order: 3
      },
      {
        id: "reverse-string",
        title: "Реверс строки",
        description: "Напишите функцию для переворота строки задом наперёд",
        difficulty: "medium",
        xpReward: 150,
        coinReward: 50,
        timeLimit: 600,
        starterCode: "function reverseString(str) {\n  // Ваш код здесь\n}",
        solution: "function reverseString(str) {\n  return str.split('').reverse().join('');\n}",
        testCases: JSON.stringify([
          { name: "reverseString('hello') = 'olleh'", input: ["hello"], expected: "olleh" },
          { name: "reverseString('abc') = 'cba'", input: ["abc"], expected: "cba" },
          { name: "reverseString('') = ''", input: [""], expected: "" },
          { name: "reverseString('a') = 'a'", input: ["a"], expected: "a" }
        ]),
        requirements: [
          "Функция должна называться reverseString",
          "Принимает один параметр: str (строка)",
          "Возвращает перевёрнутую строку"
        ],
        hints: [
          "Используйте методы массива: split, reverse, join",
          "Сначала превратите строку в массив символов"
        ],
        order: 4
      },
      {
        id: "fibonacci",
        title: "Число Фибоначчи",
        description: "Реализуйте функцию для вычисления n-го числа Фибоначчи",
        difficulty: "medium",
        xpReward: 200,
        coinReward: 75,
        timeLimit: 900,
        starterCode: "function fibonacci(n) {\n  // Ваш код здесь\n}",
        solution: "function fibonacci(n) {\n  if (n <= 1) return n;\n  let a = 0, b = 1;\n  for (let i = 2; i <= n; i++) {\n    [a, b] = [b, a + b];\n  }\n  return b;\n}",
        testCases: JSON.stringify([
          { name: "fibonacci(0) = 0", input: [0], expected: 0 },
          { name: "fibonacci(1) = 1", input: [1], expected: 1 },
          { name: "fibonacci(5) = 5", input: [5], expected: 5 },
          { name: "fibonacci(10) = 55", input: [10], expected: 55 }
        ]),
        requirements: [
          "Функция должна называться fibonacci",
          "Принимает один параметр: n (неотрицательное целое число)",
          "Возвращает n-ое число Фибоначчи"
        ],
        hints: [
          "Последовательность Фибоначчи: 0, 1, 1, 2, 3, 5, 8, 13...",
          "Каждое число равно сумме двух предыдущих",
          "Используйте цикл для эффективного решения"
        ],
        order: 5
      },
      {
        id: "quick-sort",
        title: "Быстрая сортировка",
        description: "Реализуйте алгоритм быстрой сортировки для массива чисел",
        difficulty: "hard",
        xpReward: 300,
        coinReward: 100,
        timeLimit: 1500,
        starterCode: "function quickSort(arr) {\n  // Ваш код здесь\n}",
        solution: "function quickSort(arr) {\n  if (arr.length <= 1) return arr;\n  const pivot = arr[Math.floor(arr.length / 2)];\n  const left = arr.filter(x => x < pivot);\n  const middle = arr.filter(x => x === pivot);\n  const right = arr.filter(x => x > pivot);\n  return [...quickSort(left), ...middle, ...quickSort(right)];\n}",
        testCases: JSON.stringify([
          { name: "Сортирует [3,1,4,1,5,9,2,6]", input: [[3,1,4,1,5,9,2,6]], expected: [1,1,2,3,4,5,6,9] },
          { name: "Сортирует [5,2,8,1,9]", input: [[5,2,8,1,9]], expected: [1,2,5,8,9] },
          { name: "Сортирует []", input: [[]], expected: [] },
          { name: "Сортирует [1]", input: [[1]], expected: [1] }
        ]),
        requirements: [
          "Функция должна называться quickSort",
          "Принимает массив чисел",
          "Возвращает отсортированный массив",
          "Использует алгоритм быстрой сортировки"
        ],
        hints: [
          "Выберите опорный элемент (pivot)",
          "Разделите массив на элементы меньше, равные и больше pivot",
          "Рекурсивно отсортируйте подмассивы"
        ],
        order: 6
      }
    ];

    defaultChallenges.forEach(challenge => {
      this.challenges.set(challenge.id, challenge);
    });
  }

  // Player operations
  async getPlayer(id: string): Promise<Player | undefined> {
    return this.players.get(id);
  }

  async getPlayerByUsername(username: string): Promise<Player | undefined> {
    return Array.from(this.players.values()).find(
      (player) => player.username === username,
    );
  }

  async createPlayer(insertPlayer: InsertPlayer): Promise<Player> {
    const id = randomUUID();
    const player: Player = { 
      ...insertPlayer, 
      id,
      level: 1,
      xp: 0,
      coins: 0,
      createdAt: new Date()
    };
    this.players.set(id, player);
    return player;
  }

  async updatePlayer(id: string, updates: Partial<Player>): Promise<Player | undefined> {
    const player = this.players.get(id);
    if (!player) return undefined;
    
    const updatedPlayer = { ...player, ...updates };
    this.players.set(id, updatedPlayer);
    return updatedPlayer;
  }

  // Challenge operations
  async getAllChallenges(): Promise<Challenge[]> {
    return Array.from(this.challenges.values()).sort((a, b) => a.order - b.order);
  }

  async getChallenge(id: string): Promise<Challenge | undefined> {
    return this.challenges.get(id);
  }

  async createChallenge(challenge: InsertChallenge): Promise<Challenge> {
    this.challenges.set(challenge.id, challenge as Challenge);
    return challenge as Challenge;
  }

  // Progress operations
  async getPlayerProgress(playerId: string): Promise<Progress[]> {
    return Array.from(this.progress.values()).filter(
      (p) => p.playerId === playerId
    );
  }

  async getChallengeProgress(playerId: string, challengeId: string): Promise<Progress | undefined> {
    return Array.from(this.progress.values()).find(
      (p) => p.playerId === playerId && p.challengeId === challengeId
    );
  }

  async createProgress(data: InsertProgress): Promise<Progress> {
    const id = randomUUID();
    const progress: Progress = {
      id,
      playerId: data.playerId,
      challengeId: data.challengeId,
      completed: data.completed ?? false,
      bestTime: data.bestTime ?? null,
      attempts: data.attempts ?? 0,
      lastAttempt: data.lastAttempt ?? null,
    };
    const key = `${data.playerId}-${data.challengeId}`;
    this.progress.set(key, progress);
    return progress;
  }

  async updateProgress(playerId: string, challengeId: string, updates: Partial<Progress>): Promise<Progress> {
    const key = `${playerId}-${challengeId}`;
    const existing = await this.getChallengeProgress(playerId, challengeId);
    
    const progress: Progress = existing 
      ? { ...existing, ...updates }
      : {
          id: randomUUID(),
          playerId,
          challengeId,
          completed: false,
          bestTime: null,
          attempts: 0,
          lastAttempt: null,
          ...updates
        };
    
    this.progress.set(key, progress);
    return progress;
  }
}

export const storage = new MemStorage();
