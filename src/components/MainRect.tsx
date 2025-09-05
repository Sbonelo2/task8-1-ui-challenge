import React from 'react'
import Rectangle from './Rectangle';
import Square from './Square';
import Squ from './Squ'
// import Button from './Button';
export default function MainRect() {
  return (
    <div
      style={{
        // border: "2px solid black",
        height: "90%",
        width: "50%",
        // borderRadius: "12px",
        padding: "3%",
        borderRadius: "12px",
      }}
    >
      <Rectangle />
      <div
        style={{
          display: "flex",
          height: "50%",
          width: "100%",
        }}
      >
        <Square />
        <Squ />
      </div>
      {/* <Rectangle /> */}
    </div>
  );
}
