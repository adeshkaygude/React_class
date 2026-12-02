import React, { Component } from "react";

class VisitorCounter extends Component {
  state = {
    count: 0,
    user: [],
  };

  // Visitor count वाढवण्यासाठी
  addVisitor = () => {
    this.setState((state) => ({
      count: state.count + 1,
    }));
  };

  // Visitor count कमी करण्यासाठी
  removeVisitor = () => {
    this.setState((state) => ({
      count: state.count > 0 ? state.count - 1 : 0,
    }));
  };

  render() {
    return (
      <>
        <h3>Total Visitors are: {this.state.count}</h3>

        <button onClick={this.addVisitor}>Add Visitor</button>

        <button onClick={this.removeVisitor}>Remove Visitor</button>
      </>
    );
  }
}

export default VisitorCounter;
//task
//priority ,description,form ,low asel green ,middle asel tar red  ,no priority asel tar while 
