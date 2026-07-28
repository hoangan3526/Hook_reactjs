import { useEffect, useState } from "react";
const course = [
  { id: 1, name: "HTML CSS" },
  { id: 2, name: "ReactJS" },
  { id: 3, name: "FULLSTACK" },
];
function Content() {
  return (
    <div className="content">
      <ul>
        {course.map((course) => (
          <li key={course.id}>{course.name}</li>
        ))}
      </ul>
    </div>
  );
}
export default Content;
