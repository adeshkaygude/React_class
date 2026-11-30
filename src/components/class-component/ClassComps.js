import React, { Component, Fragment } from "react";
import UserProfile from "./UserProfile";
import VisitorCounter from "./visitorCounter";

const data = [
  { name: "adesh", age: 10, mobile: "11111", city: "pune" },
  { name: "adesh", age: 10, mobile: "11111", city: "pune" },
  { name: "adesh", age: 10, mobile: "11111", city: "pune" },
  { name: "adesh", age: 10, mobile: "11111", city: "pune" },
];

export default class ClassComps extends Component {
  render() {
    return (
      <>
        <h3>ClASS componetn </h3>
        <section
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 10,
          }}
        >
          {data.map((u, i) => (
            <Fragment key={i}>
              <UserProfile {...u} />
            </Fragment>
          ))}
        </section>
        <hr />
        <VisitorCounter />
      </>
    );
  }
}
