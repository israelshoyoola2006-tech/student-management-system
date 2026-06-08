PROJECT OVERVIEW (STUDENT MANAGEMENT SYSTEM)

 Thought Process

When I started this assignment, my first goal was to understand the structure of the data I would be working with. Since every student has a status that can only be one of a few specific values, I decided to use an enum (`StudentStatus`) to make those values consistent throughout the application.

Next, I created a `Course` type because every course follows the same structure, containing an ID and a name. After that, I created a `Student` interface to define exactly what information each student should have. This helped me take advantage of TypeScript's type safety and prevented mistakes when creating student records.

Once the data structures were in place, I created an array of six students. While creating the data, I made sure that each student had a unique ID, at least two courses, a score between 0 and 100, and different statuses as required by the assignment.

For each task, I chose the array method that best matched the problem:

 I used `forEach()` to loop through the students and display their names.
 I used `map()` to create a new array containing only student names.
 I used `filter()` to find active students and high-performing students.
 I used `find()` to locate a specific student using their ID.
 I used `reduce()` to calculate the average score and count students based on their status.
 I used `flatMap()` together with `map()` to extract all course names from the students' course lists.

For the grading system, I created a custom `Grade` type and a function that converts a student's score into the appropriate letter grade. This allowed me to demonstrate how custom types can make code more predictable and easier to maintain.

One of the biggest things I learned from this assignment was how TypeScript helps catch errors early. During development, TypeScript immediately pointed out issues such as incorrect property names and type mismatches, making debugging much easier.

Overall, this project helped me gain practical experience working with TypeScript types, interfaces, enums, functions, and array methods while reinforcing the importance of writing type-safe code.
