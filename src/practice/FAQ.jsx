
import { useState } from "react";

const questions = [
  {
    id: 1,
    question: "What is React?",
    answer: "React is a JavaScript library for building user interfaces."
  },
  {
    id: 2,
    question: "What is useState?",
    answer: "useState is a React Hook used to manage component state."
  },
  {
    id: 3,
    question: "What is JSX?",
    answer: "JSX allows us to write HTML-like code inside JavaScript."
  },
  {
    id: 4,
    question: "What are props?",
    answer: "Props are used to pass data from parent to child components."
  }
];

function FAQItem({ question, answer }) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button onClick={() => setOpen(!open)}>
        {question} {open ? "-" : "+"}
      </button>

      {open && <p>{answer}</p>}
    </div>
  );
}

function FAQ() {
  return (
    <div>
      <h2>Frequently Asked Questions</h2>

      {questions.map((item) => (
        <FAQItem
          key={item.id}
          question={item.question}
          answer={item.answer}
        />
      ))}
    </div>
  );
}

export default FAQ;

