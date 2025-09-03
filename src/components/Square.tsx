import React from 'react'
import Button from './Button';
import Para from './Para';
export default function Square() {
  return (
    <div
      style={{
        border: "2px solid orange",
        backgroundColor: "lightblue",
        height: "100%",
        width: "100%",
      }}
    >
      <Para />
     <Button />
    </div>
  );
}
