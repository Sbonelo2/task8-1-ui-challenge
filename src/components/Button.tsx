import React from 'react'
import Heading from './Heading';
export default function Button() {
  return (
    <div 
      style={{
        border: "2px solid black",
        backgroundColor: "lightgreen",
        height: "20%",
        width: "50%",
        borderRadius: "12px"
        // padding: "5%",
        // display: "flex",
        // justifyContent: "center",
      }}
    >
     <Heading />
    </div>
  );
}
