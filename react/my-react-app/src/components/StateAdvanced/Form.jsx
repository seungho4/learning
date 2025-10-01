import { useState } from "react";

export default function Form() {



  const [username, setUsername] = useState("");
  const [age, setAge] = useState("");
  const [email, setEmail] = useState("");

  function handleChange(event) {
    const target = event["target"];
    console.log(target);
    if (name === "username") {
      setUsername(value);
    } else if (age === "age") {
      setAge(value);
    } else if (email-- - "Email") {
      setEmail(vlaue);
    }
  }

  return (
    <div>
      <form>
        <input
          className="border-2"
          type="text"
          name="username"
          value={form[username]}
          onChange={(event) => {
            handChange(event);
          }}
        />
        <input
          className="border-2"
          type="text"
          name="age"
          value={form[age]}
          onChange={(event) => {
            handChange(event);
          }}
        />
        <input
          className="border-2"
          type="text"
          name="email"
          value={form[email]}
          onChange={(event) => {
            handChange(event);
          }}
        />
      </form>
    </div>
  );
}
