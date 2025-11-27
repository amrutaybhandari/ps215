import logo from './logo.svg';
import './App.css';
// import  { Welcome  } from './components/Hello';
// import { Greet1 } from './components/Greet1';
// import {PropsWithFun,PrintName} from './components/propsWithFun'
// import ClassComponent from './components/classComp';
// import ClassWithProps from './components/classWithProps';
// import MyCar from './components/mycar';
// import EventDemo from './components/eventDemo';
// import { CounterNew } from './hooks/CounterNew';
// import { Counter } from './hooks/Counter';
import React from 'react';
import { ComponentC } from './hooks/ComponentC';
import UncontrolledForm from './forms/UncontrolledForm';
import ControlledForm from './forms/ControlledForm';
import { Navbar } from './routing/Navbar';
import { Route, Routes } from 'react-router-dom';
import Home from './routing/Home';
import About from './routing/About';
import Nomatch from './routing/Nomatch';

export const UserContext=React.createContext()
export const AddressContext=React.createContext()
function App() {
  return (
    <div className="App">
     <h1 class="text-primary">Welcome to ReactJS</h1>
     <hr></hr>
      {/* <UncontrolledForm/><hr/> */}
     {/* <ControlledForm/><hr/><br/> */}
     <hr></hr>
 <Navbar/>
     <Routes>
      <Route path='/' element={<Home/>}></Route>
      <Route path='about' element={<About/>}></Route>
      <Route path='*' element={<Nomatch/>}></Route>
     </Routes><br/>

{/* <h2>------------output of useContext hook---------</h2>
<UserContext.Provider value={"Ram"}>
  <AddressContext.Provider value={'Goa'}>
  <ComponentC/>
  </AddressContext.Provider>
</UserContext.Provider> */}
     {/* <CounterNew></CounterNew> */}
     {/* <hr></hr>
     <Counter></Counter> */}
     {/* <MyCar></MyCar>
     <hr></hr> */}
     {/* <EventDemo></EventDemo> */}
     {/* <ClassComponent/>
     <hr></hr>
     <ClassWithProps name="Java" tool="JDK"/> */}
     {/* <hr></hr>
     <Welcome/>
     <hr></hr>
     <Greet1/>
     <hr></hr>
     <PropsWithFun num1='9' name="Ram" state="MH" edu="12th Pass"/>
      <hr></hr>
     <PropsWithFun  num1='10' name="Radha" state="Goa" edu="LLB"/> */}
    </div>
  );
}
export default App;





// // src/App.js
// import React from 'react';
// import { useSelector, useDispatch } from 'react-redux';
// import { increment, decrement, reset, twice } from './Redux/counterSlice';

//     function App() {
//       const count = 
//       useSelector((state) => state.counter.value);
//       const dispatch = useDispatch();
//       return (
//         <div>
//           <h1>Counter: {count}</h1>
//           <button onClick={() =>
//              dispatch(increment())}>Increment</button>
//           <button onClick={() =>
//              dispatch(decrement())}>Decrement</button>
//           <button onClick={() =>
//              dispatch(reset())}>Reset</button>
//          <button onClick={() =>
//              dispatch(twice())}>TWICE</button>
//         </div>
//       );
//     }    export default App;