import React, { useContext, useState } from "react";
import { PriorityContext } from "./PriorityContext";

const FormData = () => {
  const { addTask } = useContext(PriorityContext);

  const [formdata, setformdata] = useState({
    taskName: "",
    description: "",
    priority: "",
  });

  // update a input value
  const handleChange = (e) => {
    setformdata({
      ...formdata,
      [e.target.name]: e.target.value,
    });
  };

  // submit
  const handleSubmit = (e) => {
    e.preventDefault();

    // pass data to parent component
    addTask(formdata);

    // reset the form
    setformdata({
      taskName: "",
      description: "",
      priority: "",
    });
  };

  return (
    <div>
      <h3>Form</h3>

      <form onSubmit={handleSubmit}>
        <input
          style={{
            width: "auto",
            height: 25,
            padding: 1,
            margin: 5,
            borderRadius: 2,
          }}
          type="text"
          name="taskName"
          placeholder="Enter Task name:"
          value={formdata.taskName}
          onChange={handleChange}
          required
        />

        <br />

        <input
          style={{
            width: "auto",
            height: 25,
            padding: 1,
            margin: 5,
            borderRadius: 2,
          }}
          type="text"
          name="description"
          placeholder="Enter your description:"
          value={formdata.description}
          onChange={handleChange}
          required
        />

        <br />

        <select
          style={{
            width: "auto",
            height: 25,
            padding: 1,
            margin: 5,
            borderRadius: 2,
          }}
          name="priority"
          value={formdata.priority}
          onChange={handleChange}
        >
          <option value="">No Priority</option>
          <option value="low">Low Priority</option>
          <option value="middle">Middle Priority</option>
        </select>

        <br />
        <br />

        <button
          style={{ height: 25, width: 100, borderRadius: 5 }}
          type="submit"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default FormData;
