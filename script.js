const courses = [
  {
    title: "HTML Basics",
    desc: "Learn structure of web pages"
  },
  {
    title: "CSS Design",
    desc: "Make websites beautiful"
  },
  {
    title: "JavaScript",
    desc: "Add logic & interaction"
  },
  {
    title: "React JS",
    desc: "Build modern UI apps"
  },
  {
    title: "Node + Express",
    desc: "Backend Development"
  },
  {
    title: "Full Stack",
    desc: "Frontend + Backend Complete"
  }
];

const courseList = document.getElementById("courseList");

courses.forEach(course => {
  const card = document.createElement("div");
  card.className = "card";

  card.innerHTML = `
    <h3>${course.title}</h3>
    <p>${course.desc}</p>
    <button>Enroll Now</button>
  `;

  courseList.appendChild(card);
});