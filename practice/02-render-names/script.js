// Task 2: renderNames (Easy)
// Show every name from the array in the list.
//
// - Use forEach.
// - Create one li for each name.
//
// Expected result:
// The list shows the four names.

const students = ["Aisha", "Omar", "Sara", "Ali"];

// your code
const list = document.getElementById("list");
students.forEach((student) => {
    const elem = document.createElement("li");
    elem.textContent = `${student}`;
    list.append(elem);

})