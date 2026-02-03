import "./style.css";

let courses = [];

document.addEventListener("DOMContentLoaded",  () => {
  document.querySelector("#search").addEventListener("input", filterCourses);
  loadCourses();
});

async function loadCourses() {
  const url = "https://webbutveckling.miun.se/files/ramschema.json";

  try {
    const response = await fetch(url);
    courses = await response.json();

    displayCources(courses);
  } catch (error) {
    console.error("Error: ", error);
  }
}

function filterCourses() {
  let searchPhrase = document.querySelector("#search").value;
  let filteredCourses = courses.filter(
    (course) =>
      course.code.toLowerCase().includes(searchPhrase) ||
      course.coursename.toLowerCase().includes(searchPhrase),
  );
  displayCources(filteredCourses);
}

function displayCources(courses) {
  const courseListEl = document.querySelector("#course-list");
  courseListEl.innerHTML = "";

  courses.forEach((course) => {
    courseListEl.innerHTML += `
    <tr>
    <td>${course.code}</td>
    <td>${course.coursename}</td>
    <td>${course.progression}</td>
    <td><a href="${course.syllabus}" target="_blank" rel="noopener noreferrer">Visa kursplan</a></td>
</tr>

    `;
  });
}

function sortCourseList() {
  const sortCourseListEl = document.querySelector("#course-heading");
}
