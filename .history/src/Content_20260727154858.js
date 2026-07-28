import { useEffect, useState } from "react";
const course = [
  { id: 1, name: "HTML CSS" },
  { id: 2, name: "ReactJS" },
  { id: 3, name: "FULLSTACK" },
];
function Content() {
  const [lessonId, setLessonId] = useState(1);
  return (
    <div className="content">
      <ul>
        {course.map((course) => (
          <li
            key={course.id}
            style={{ color: (lessonId = course.id ? "red" : "#333") }}
          >
            {course.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
export default Content;
