

let courses = [];

document.addEventListener("DOMContentLoaded", () => {
  loadCourses();

  /*Händelselyssnare till sortering av sökfiltrering */
  document.querySelector("#search").addEventListener("input", filterCourses);

  /*Händelselyssnare till sortering av kursnamn */
  document.querySelector("#code-heading").addEventListener("click", () => {
    const sortedByCode = [...courses].sort((a, b) =>
      a.code (b.code),
    );
    displayCourses(sortedByCode);
  });

/*Händelselyssnare till sortering av kursnamn */
  document.querySelector("#name-heading").addEventListener("click", () => {
    const sortedByName = [...courses].sort((a, b) =>
      a.coursename.localeCompare(b.coursename),
    );
    displayCourses(sortedByName);
  });

});

async function loadCourses() {
  const url = "https://webbutveckling.miun.se/files/ramschema.json";

  try {
    const response = await fetch(url);
    courses = await response.json();

    displayCourses(courses);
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
  displayCourses(filteredCourses);
}

function displayCourses(courses) {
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
