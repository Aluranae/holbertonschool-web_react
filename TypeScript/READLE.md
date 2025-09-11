# TypeScript

This project explores **advanced TypeScript features** such as interfaces, classes, namespaces, declaration merging, and nominal typing through a set of progressive tasks. It is the fifth project in the TypeScript module of Holberton School’s curriculum.

## Learning Objectives

By completing this project, students will be able to:

- Create and extend TypeScript interfaces
- Declare and use TypeScript classes
- Work with namespaces and declaration merging
- Understand advanced types such as string literal types and branded types (nominal typing)
- Apply ambient namespaces and declaration merging
- Create types and functions specific to use-cases like Employees, Teachers, and more

---

## Tasks

### 0. Creating an interface for a student
Define a `Student` interface with properties for `firstName`, `lastName`, `age`, and `location`. Create two students and render them in a basic HTML table using vanilla TypeScript.

---

### 1. Let's build a Teacher interface
Create a `Teacher` interface with specific attributes and extend it with additional ones using an index signature.

---

### 2. Extending the Teacher class
Define a new interface named `Directors` that extends `Teacher` and adds a `numberOfReports` property.

---

### 3. Printing teachers
Write a function `printTeacher` that takes a teacher's first and last name and returns a formatted string like “J. Doe”. Also, define a `printTeacherFunction` interface for this function.

---

### 4. Writing a class
Define a class `StudentClass` that implements an interface for describing students. Implement methods to retrieve the student’s full name.

---

### 5. Advanced types Part 1
Create a `Subject` interface with specific literal types (e.g., `'Math' | 'History'`) and functions tied to subjects. This introduces discriminated unions.

---

### 6. Creating functions specific to employees
Implement a function that returns different employee objects based on their salary. Define an interface for `Employee` and use string literal types for roles.

---

### 7. String literal types
Use string literal types to restrict function parameters (e.g., `Math`, `History`) and return subject-specific responses from a `teachClass` function.

---

### 8. Ambient Namespaces
Introduce ambient namespaces by creating TypeScript modules (namespaces) to define shared types and extend them in other files.

---

### 9. Namespace & Declaration merging
Implement multiple files using the same namespace (`Subjects`) and demonstrate declaration merging through interfaces and class implementations like `Cpp`, `Java`, and `React`.

---

### 10. Brand convention & Nominal typing
Use branding to simulate nominal typing in TypeScript. Define `MajorCredits` and `MinorCredits` interfaces with a unique brand field and implement two functions to sum them accordingly.

---

## Author

Holberton School – TypeScript Module