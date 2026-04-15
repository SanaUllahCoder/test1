


// <h1>Section 1: Multiple Choice Questions (10 Marks)</h1>

//     <h2>1. What does map() return?</h2>
//     <p>a) Single value</p>
//     <p>b) New array</p>
//     <p>c) Boolean</p>
//     <p>d) Undefined</p>
//     <h2>Correct Option : b</h2>


//     <h2>2. What is filter() used for?</h2>
//     <p>a) Sorting</p>
//     <p>b) Looping</p>
//     <p>c) Selecting elements based on condition</p>
//     <p>d) Deleting</p>
//     <h2>Correct Option : C</h2>


//     <h2>3. What does forEach() return?</h2>
    //    ans : undefined


// 4. Which method returns the first matching element?
// ans: find()


// 5. Which method returns the index of the first match?
// ans: findIndex()


// section 2: Section 2: Output Based Questions (20 Marks)

// question 1
let arr = [1, 2, 3, 4];
let result = arr.map(x => x * 2);
console.log(result);
// code output [2,4,6,8]

// Question 2
let arr1 = [5, 10, 15];
let result1 = arr.filter(x => x > 10);
console.log(result1);
// code output: 


// Question 3:
let arr2 = [1, 2, 3];
let sum = arr.reduce((acc, val) => acc + val, 0);
console.log(sum);
// code output: 10


// Section 3: Section 3: Coding Questions (40 Marks)

// 1. Use map() to square all numbers in [1,2,3,4,5];
let numbers = [1, 2, 3, 4, 5];
let results = numbers.map(x => x * 2);
console.log(results);
// code output : [2,4,6,8,10]


// 2. Use filter() to get even numbers.
let filter1 = [1, 2, 3, 4, 5];
let evens = filter1.filter(n => n % 2 === 0);
console.log(evens);
// code output: [2,4]

// 3. Use reduce() to calculate sum.
let sum1 = numbers.reduce((acc, n) => acc + n, 0);
console.log(sum);

// 4. Use find() to get first number greater than 3.
let firstGreaterThan3 = numbers.find(n => n > 3);
console.log(firstGreaterThan3);

// 5. Use findIndex() to get index of number 4.
let indexOf4 = numbers.findIndex(n => n === 4);
console.log(indexOf4);

// 6. Merge [1,2] and [3,4] using concat().
let mrg1 = [1, 2];
let mrg2 = [3, 4];

let merged = mrg1.concat(mrg2);
console.log(merged);
// code output : [1,2,3,4]

// 7. Join ['Hello','World'] into 'Hello World' using join().
let words = ['Hello', 'World'];
let sentence = words.join(' ');
console.log(sentence);

// 8. Sort an array in ascending order using sort().
let unsorted = [5, 2, 8, 1, 3];
let sorted = unsorted.sort((a, b) => a - b);
console.log(sorted);
// 

// 9. Reverse an array using reverse().
let arr5 = [1, 2, 3, 4, 5];
let reversed = arr5.reverse();
console.log(reversed);

// Section 4: Section 4: Real-Life Problem (30 Marks)

// Given:
let students = [
    { name: 'Ali', marks: 80 },
    { name: 'Sara', marks: 45 },
    { name: 'Ahmed', marks: 70 }
];

// 1. Get passing students using filter().
let passingStudents = students.filter(student => student.marks >= 50);
console.log(passingStudents);
// code output : 
// { name: 'Ahmed', marks: 70 },  { name: 'Ali', marks: 80 },

// 2. Extract only names using map().
let names = students.map(student => student.name);
console.log(names);
// Code Output : ['Ali', 'Sara', 'Ahmed']


// 3. Calculate total marks using reduce().
let totalMarks = students.reduce((sum, student) => sum + student.marks, 0);
console.log(totalMarks);
// code output : 195
