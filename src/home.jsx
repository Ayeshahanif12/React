import React, { useEffect } from "react";

function Home(props) {

    const {name} = props;
  return(
  <>
  <h1>Home Component {name}</h1>;
  </>
  )
} 
//   useEffect(()=>{
// const interval = setInterval(()=>{
// console.log("interval")
// })

// return()=>{
//   clearInterval(interval)
//   console.log("unmount")
// }
//   },[])
    //one way data binding from parent to child using props

// const {name, age} = props;
//   return <h1>{props.name}</h1>;
// }

// export default Home;

// import React from "react";

// function Home() {
//   return <h1>Home Component</h1>;
// }

export default Home;