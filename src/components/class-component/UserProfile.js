import React, { Component } from "react";

class UserProfile extends Component {
  render() {
    const { name, mobile, age, city } = this.props;
    return (
      <div style={{ border: "1px solid #0009", padding: 10 }}>
        <h3>Name : {name}</h3>
        <p>Mobile : {mobile}</p>
        <p>Age : {age}</p>
        <p>City : {city}</p>
      </div>
    );
  }
}

export default UserProfile;
