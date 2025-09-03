import React from 'react'
import MainRect from './MainRect'
import Rectangle from './Rectangle'
export default function Window() {
  return (
      <div style={{
      // backgroundColor: "red",
        // border: "2px solid red",
          width: "100%",
          height: "100%",
          padding: "7%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center"
      }}
      > <MainRect />
          
      
      </div>

      
  )
}
