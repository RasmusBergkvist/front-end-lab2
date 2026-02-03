import "./style.css";

document.addEventListener("DOMContentLoaded", async () => {
  loadCourses();
});

async function loadCourses() {
  const url = "https://webbutveckling.miun.se/files/ramschema.json";

  try {
    const response = await fetch(url);
    const courses = await response.json();

    displayCources(courses);
  } catch (error) {
    console.error("Error: ", error);
  }
}

function displayCources(courses) {
  const courseListEl = document.querySelector("#course-list");

  courses.forEach(course => {
    courseListEl.innerHTML += `
    <tr>
    <td>${course.code}</td>
    <td>${course.coursename}</td>
    <td><a href="${course.syllabus}" target="_blank" rel="noopener noreferrer">Visa kursplan</a></td>
    <td>${course.progression}</td>
</tr>

    `
  });
}
displayCources();