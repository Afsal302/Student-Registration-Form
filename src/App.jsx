
import { useState } from "react";
import "./App.css";

function App() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const [course, setCourse] = useState("");
  const [phone, setPhone] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    alert("Registration Successful!");

    console.log("Name:", name);
    console.log("Email:", email);
    console.log("Age:", age);
    console.log("Course:", course);
    console.log("Phone:", phone);
  }

  return (
    <div className="container">

      <h1>Student Registration Form</h1>

      <form onSubmit={handleSubmit}>

        <label>Name</label>
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <label>Email</label>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>Age</label>
        <input
          type="number"
          placeholder="Enter your age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          required
        />

        <label>Phone Number</label>
        <input
          type="tel"
          placeholder="Enter your phone number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
        />

        <label>Course</label>
        <select
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          required
        >
          <option value="">Select Course</option>
          <option value="Python">Python</option>
          <option value="Java">Java</option>
          <option value="React">React</option>
          <option value="Web Development">Web Development</option>
        </select>

        <button type="submit">Register</button>

      </form>

    </div>
  );
}

export default App;
