# TypeScript Problem Solving Assignment

A collection of **20 medium → hard level TypeScript problem-solving tasks** focusing on real-world programming concepts.

The goal of this project is to practice:

* Arrays
* Objects
* Strings
* `map`, `filter`, `reduce`
* Sorting
* Recursion
* Generics
* Async logic
* Real-world data manipulation

---

# Project Structure

```
typescript-problem-solving
 ├ task01.ts
 ├ task02.ts
 ├ task03.ts
 ├ task04.ts
 ├ task05.ts
 ├ task06.ts
 ├ task07.ts
 ├ task08.ts
 ├ task09.ts
 ├ task10.ts
 ├ task11.ts
 ├ task12.ts
 ├ task13.ts
 ├ task14.ts
 ├ task15.ts
 ├ task16.ts
 ├ task17.ts
 ├ task18.ts
 ├ task19.ts
 └ task20.ts
```

Each file contains:

* Function implementation
* Example input
* Example output

---

# Rules

1. TypeScript only
2. Each task implemented as a **separate function**
3. Avoid using `any` unless necessary
4. Use modern JavaScript methods:

   * `map`
   * `filter`
   * `reduce`
   * `sort`
5. Use proper **interfaces and types**

---

# Tasks Overview

## Task 1 — Remove Duplicate Objects

Remove duplicate objects from an array based on `id`.

Example:

```
Input
[
 { id:1, name:"A"},
 { id:2, name:"B"},
 { id:1, name:"A"}
]

Output
[
 { id:1, name:"A"},
 { id:2, name:"B"}
]
```

---

## Task 2 — Group Users by Role

Group users into categories based on their role.

Example:

```
Input
[
 { id:1, name:"A", role:"admin"},
 { id:2, name:"B", role:"user"},
 { id:3, name:"C", role:"admin"}
]

Output
{
 admin:[...],
 user:[...]
}
```

---

## Task 3 — Find Missing Number

Given a sorted array from `1..n`, find the missing number.

Example

```
Input
[1,2,3,5,6]

Output
4
```

---

## Task 4 — Chunk an Array

Split an array into smaller arrays of a given size.

Example

```
Input
[1,2,3,4,5]
size = 2

Output
[[1,2],[3,4],[5]]
```

---

## Task 5 — Sort Users by Age and Name

Sort users:

1. Age ascending
2. If age is equal → sort by name alphabetically

---

## Task 6 — Most Frequent Word

Find the most frequent word in a sentence.

Example

```
Input
"javascript is powerful and javascript is popular"

Output
javascript
```

---

## Task 7 — Check Anagram

Check if two strings are anagrams.

Example

```
Input
listen
silent

Output
true
```

---

## Task 8 — String Compression

Compress repeated characters.

Example

```
Input
aaabbcccc

Output
a3b2c4
```

---

## Task 9 — Longest Unique Substring

Find the longest substring without repeating characters.

Example

```
Input
abcabcbb

Output
abc
```

---

## Task 10 — Palindrome Checker

Check if a sentence is a palindrome ignoring spaces and case.

Example

```
Input
A man a plan a canal Panama

Output
true
```

---

## Task 11 — Merge Two Arrays by ID

Merge users and profiles using `id`.

Example

```
users = [
 {id:1,name:"A"},
 {id:2,name:"B"}
]

profiles = [
 {userId:1,age:25},
 {userId:2,age:30}
]
```

Output

```
[
 {id:1,name:"A",age:25},
 {id:2,name:"B",age:30}
]
```

---

## Task 12 — Aggregate Sales Data

Calculate total sales and sales by product.

Example

```
Input
[
 {product:"A", amount:100},
 {product:"B", amount:200},
 {product:"A", amount:50}
]

Output
{
 totalSales:350,
 productSales:{
  A:150,
  B:200
 }
}
```

---

## Task 13 — Search Filter

Search users by:

* name
* username
* email

Search should be **case-insensitive**.

---

## Task 14 — Pagination Function

Create a generic pagination utility.

Example output

```
{
 data:[],
 totalPages:number
}
```

---

## Task 15 — Flatten Nested Array

Flatten deeply nested arrays.

Example

```
Input
[1,[2,3],[4,[5]]]

Output
[1,2,3,4,5]
```

---

## Task 16 — Count Nested Comments

Count total comments including nested replies.

Example

```
{
 id:1,
 replies:[
  { id:2, replies:[] },
  {
   id:3,
   replies:[
     {id:4,replies:[]}
   ]
  }
 ]
}
```

Output

```
4
```

---

## Task 17 — Debounce Function

Create a debounce utility.

```
debounce(fn, delay)
```

The function executes only after the delay passes without additional calls.

---

## Task 18 — Deep Clone Object

Create a function that deeply clones an object including nested objects.

---

## Task 19 — Top K Frequent Numbers

Return the `k` most frequent numbers.

Example

```
Input
[1,1,1,2,2,3]
k = 2

Output
[1,2]
```

---

## Task 20 — Rate Limiter

Create a function that limits calls.

Example

```
limit = 3
interval = 1000ms
```

Only **3 calls per second** are allowed.

---

# How to Run

Install TypeScript if not installed:

```
npm install -g typescript
```

Compile a file:

```
tsc task01.ts
```

Run with Node:

```
node task01.js
```

---

# Author

Fazle Rabby
Computer Science & Engineering
