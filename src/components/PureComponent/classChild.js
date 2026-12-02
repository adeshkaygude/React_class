import React, { Component } from "react";

class ClassChild extends Component {
  // shouldComponentUpdate मध्ये nextProps आणि current props compare करतो
  shouldComponentUpdate(nextProps, nextState) {
    const { count, city, location } = this.props;

    // Props मध्ये बदल झाला आहे का ते तपासतो
    if (
      count !== nextProps.count ||
      city !== nextProps.city ||
      location.city !== nextProps.location.city
    ) {
      return true; // Component पुन्हा render होईल
    }

    return false; // Component पुन्हा render होणार नाही
  }

  render() {
    console.log("Class Child Component");

    const { count, city, location, greet } = this.props;

    return (
      <div>
        <h3>
          Class Child : {count}, City : {city}, Country : {location.counter}
        </h3>

        <button onClick={() => greet("xyz")}>Say Hello</button>
      </div>
    );
  }
}

export default ClassChild;
