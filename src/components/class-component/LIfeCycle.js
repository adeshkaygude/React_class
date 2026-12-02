import React, { Component } from "react";

class LIfeCycle extends Component {
  state = {
    show: true,
  };

  // Child component show/hide करणे
  toggle = () => {
    this.setState({ show: !this.state.show });
  };

  render() {
    return (
      <div>
        <h3>Life Cycle of Class Component</h3>

        <button onClick={this.toggle}>
          {this.state.show ? "Hide" : "Show"}
        </button>

        <hr />

        {this.state.show && <ClassChild />}
      </div>
    );
  }
}

export default LIfeCycle;

// Child Component
class ClassChild extends Component {
  state = {
    count: 0,
    time: "",
  };

  // 1. Mounting Phase
  componentDidMount() {
    console.log("Child Mounted");

    this.timer = setInterval(() => {
      const time = new Date().toLocaleTimeString();

      this.setState({ time });

      console.log("Timer Running");
    }, 1000);
  }

  // 2. Updating Phase
  componentDidUpdate(prevProps, prevState) {
    console.log("Child Updated");
  }

  add = () => {
    this.setState((prevState) => ({
      count: prevState.count + 1,
    }));
  };

  remove = () => {
    this.setState((prevState) => ({
      count: prevState.count - 1,
    }));
  };

  render() {
    console.log("Child Rendered");

    return (
      <>
        <button onClick={this.add}>Add</button>
        <button onClick={this.remove}>Remove</button>

        <h3>
          Child Count: {this.state.count}
          <br />
          Time: {this.state.time}
        </h3>
      </>
    );
  }

  // 3. Unmounting Phase
  componentWillUnmount() {
    console.log("Child Unmounted");

    clearInterval(this.timer);
  }
}
