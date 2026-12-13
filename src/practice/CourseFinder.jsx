
import { useState, useEffect } from "react";

function CourseFinder() {
  const [category, setCategory] = useState("All");
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);

  const categories = ["All", "Web", "Programming", "Data", "Design"];

  useEffect(() => {
    async function fetchCourses() {
      setLoading(true);
      setError("");

      try {
        const url =
          category === "All"
            ? "https://api.gutech.example/courses"
            : `https://api.gutech.example/courses?category=${category}`;

        const response = await fetch(url);

        if (!response.ok) {
          throw new Error("Unable to load courses.");
        }

        const data = await response.json();
        setCourses(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchCourses();
  }, [category, retry]);

  const totalHours = courses.reduce(
    (total, course) => total + course.hours,
    0
  );

  return (
    <section>
      <h2>Course Finder</h2>

      <div>
        {categories.map((item) => (
          <button
            key={item}
            onClick={() => setCategory(item)}
            style={{
              margin: "5px",
              padding: "8px 14px",
              background: category === item ? "#6b2638" : "#eee",
              color: category === item ? "white" : "black",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer"
            }}
          >
            {item}
          </button>
        ))}
      </div>

      {loading && <p>Loading courses...</p>}

      {error && (
        <div>
          <p>Error: {error}</p>
          <button onClick={() => setRetry((value) => value + 1)}>
            Try Again
          </button>
        </div>
      )}

      {!loading && !error && (
        <>
          <p>Total Courses: {courses.length}</p>
          <p>Total Hours: {totalHours}</p>

          <div>
            {courses.map((course) => (
              <article key={course.id}>
                <h3>{course.title}</h3>
                <p>Category: {course.category}</p>
                <p>Hours: {course.hours}</p>
                <p>
                  Price: {course.price === 0 ? "Free" : `Rs ${course.price}`}
                </p>
              </article>
            ))}
          </div>
        </>
      )}
    </section>
  );
}

export default CourseFinder;
