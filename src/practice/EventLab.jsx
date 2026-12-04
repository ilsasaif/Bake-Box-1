
const names = ["Brownies", "Rolls", "Cookies"];

function EventLab() {
  function sayHello() {
    console.log("Hello!");
  }

  return (
    <div>
      <h2>Event Lab</h2>

      <button onClick={sayHello()}>Say Hello</button>

      <button onClick={() => console.log("Added")}>
        Add
      </button>

      {names.map((n) => (
        <button
          key={n}
          onClick={() => console.log("Chosen:", n)}
        >
          {n}
        </button>
      ))}
    </div>
  );
}

export default EventLab;
