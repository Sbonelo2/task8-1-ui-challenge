import React from 'react'
import Square from './Square';
import Paragraph from './Paragraph';
export default function Rectangle() {
  return (
    <div
      style={{
        border: "2px solid blue",
        backgroundColor: "light white",
        height: "50%",
        width: "100%",
      }}
    >
      <Paragraph />
      
    </div>
  );
}
