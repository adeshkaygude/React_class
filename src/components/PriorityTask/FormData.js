import React, { useContext, useState } from "react";
import { PriorityContext } from "./PriorityContext";

const FormData = () => {
  const { addTask } = useContext(PriorityContext);

  // सर्व input साठी एकच state (Object)
  const [formdata, setformdata] = useState({
    taskName: "",
    description: "",
    priority: "",
  });

  // Input मधील value update करण्यासाठी function
  const handleChange = (event) => {
    const { name, value } = event.target;

    setformdata({
      ...formdata,
      [name]: value,
    });
  };

  // Form submit function
  const handleSubmit = (event) => {
    event.preventDefault();

    // नवीन task object तयार केला
    const newTask = {
      id: Date.now(),
      ...formdata,
    };

    // Context च्या मदतीने task पाठवला
    addTask(newTask);

    // Form reset केला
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
          type="text"
          name="taskName"
          placeholder="Enter Task name:"
          value={formdata.taskName}
          onChange={handleChange}
          required
        />

        <br />

        <input
          type="text"
          name="description"
          placeholder="Enter your description:"
          value={formdata.description}
          onChange={handleChange}
          required
        />

        <br />

        <select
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

        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default FormData;
