import React, { memo } from "react";

const FunChild = ({ count, city, location, greet }) => {
  console.log("Function Child Component");

  return (
    <div>
      <h3>
        Function Child : {count}, City : {city}, Country : {location.counter}
      </h3>

      <button onClick={() => greet("xyz")}>Say Hello</button>
    </div>
  );
};

// React.memo वापरून unnecessary re-rendering थांबवतो
export default memo(FunChild, (prevProps, nextProps) => {
  // दोन्ही render मधील props compare करतो
  if (
    prevProps.count !== nextProps.count ||
    prevProps.city !== nextProps.city ||
    prevProps.location.city !== nextProps.location.city ||
    prevProps.location.counter !== nextProps.location.counter ||
    prevProps.greet !== nextProps.greet
  ) {
    return false; // Props बदलले आहेत, त्यामुळे re-render होईल
  }

  return true; // Props बदललेले नाहीत, re-render होणार नाही
});
