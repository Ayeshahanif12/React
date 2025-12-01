import { use, useState } from 'react'
import { useEffect } from 'react'
import Home from './home';


function App() {
const [names,setNames] =useState(true);
  const [InputState,setInputState] = useState(0);
//   const [running,setRunning] = useState(false);
//   useEffect(() => {
//   if(running){
//     let interval = setInterval(()=>{
//       setTime((prevTime) => prevTime + 1)
//     },10)
//     return () => clearInterval (interval)
//   }}, [running])
//   function handleStart(){
//     setRunning(true)
//   }
//   function handleStop(){
//     setRunning(false)
//   }
//   function handleReset(){
//     setRunning (false)
//     setTime (0)
//   }


  return(
    <>
    <input type="text" value={InputState} onChange={(p)=>{
      setInputState(p.target.value)
    }} />
    <button onClick={()=>{
      setNames([...names,InputState])
      localStorage.setItem("stude")
    }}></button>

{/* <Home name='something' id='1'/>
<Home name='something' id='2'/> */}


{/* <h1>
    <span>{("0"+Math.floor((time/6000)%60)).slice(-2 )}:</span>
    <span>{("0"+Math.floor((time/100)%60)).slice(-2 )}:</span>
    <span>{("0"+(time%100)).slice(-2 )}</span>
    </h1>
    <button onClick={handleStart}>Start</button>
    <button onClick={handleStop}>Stop</button>
    <button onClick={handleReset}>Reset</button> */}
    
    </>
    
  )
// const [count, setCount] = useState(0);
// const [state, setState] = useState("false");
// console.log("App component rendered")

//   console.log("App component rendered")

//   let [students, setStudents] = useState([]);
//   let [ newStudent, setNewStudent] = useState("");

//   function addStudents(){
// setStudents([...students]);//spread operator
//   function addCount(){
//      setCount((prevCount) => {
//         return( prevCount + 1<= 10 ? prevCount + 1 : 10 ) 
//       })
//     }
//     function subCount(){
//       setCount((prevCount) => {
//          return( prevCount - 1>= 0 ? prevCount - 1 : 0 ) 
//        })
//      }

//      function handle(){
// setState((prev)=>{
//   return !prev
  
// })
//      }

//   useEffect(() => {
    // console.log("hello") //side effect 
  // }, [count]); // is array ke andar hum wo cheexeinn dete hai jo is function ko render karein 
  //react component rerender when state changes
  //hook always start with "use"
//   let [total, setState] = useState(0)
// function handleClick(){
  // IF WE HAVE TO UPATE THE VALUE OF STATE VARIABLE THEN WE USE THE SET FUNCTION
  // total = total + 1 // setState is ASYNCHRONOUS
//   setState(total + 1)
//   console.log(total)
  
// }

// setCount((prevCount) => {
//   console.log(prevCount)   // tooo many re rendering 
//  return (prevCount + 1)
// }); //good practice
  return (
    <>

    {/* <button onClick={addCount} */}
      {/* // console.log("hello"); //callback function
      // setCount(count + 1);//bad practice

     //good practice
    // >increment</button> */}
{/* // {state?true:false}
// <button onClick={handle}>click</button>

    // <button onClick={subCount} */}
      {/* //good practice
    // >decrement</button> */}
    {/* <Home name={"shaukat"} age={23} /> */}
    {/* <input type="text"
    value={newStudent}
    onChange={(e) => setNewStudent(e.target.value)}
     />
    {
      students.map((element, index) => {
      return <p key={index}>{index+1}  {element}</p>
      } )}
    
    <button onClick={addStudents}>Click</button> */}

{/* //       <h1>{total}</h1>
//       <button onClick={handleClick}>Click Me</button> */}
    </>
  )
}

// }

export default App
