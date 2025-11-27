import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { BrowserRouter } from 'react-router-dom';
// import { Provider } from 'react-redux';
// import { store } from './Redux/store';
//------------------With JSX DOM--------------------
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
   <BrowserRouter>
    {/* <Provider store={store}> */}
     <App />
    {/* </Provider>   */}
    </BrowserRouter>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();










// //------------------Without JSX DOM--------------------------------
// //Create First Element
// const element = React.createElement(
//   'div',{className: 'my-container' },
//   React.createElement('h1', {id:"h1tag"}, 'Good Morning'),
//   React.createElement('div',{className:"your-container"},
//     React.createElement('h1', {id:"h1tag"}, 'Bye Bye'))
//   // React.createElement('p', null, 'Welcome to ITVEDANT.'),
//   // React.createElement('p', null, 'Bye Bye.')
// );
// const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(element);





// //---------Difference between Actual DOM and Virtual DOM--------------------
// const root1=document.getElementById('root1');  //Actual DOM
// const root2=ReactDOM.createRoot(document.getElementById('root2')); 
//Virtual DOM
// //Accessing Actual DOM 
// setInterval(()=>{
//    root1.innerHTML = `
//    <div>
//     <h1>Hello Actual DOM</h1>
//     <b>${new Date().toLocaleTimeString()}</b>
//   </div>`;
// //Accessing Virtual DOM
// root2.render(
//   <div>
//     <h1>Hello Virtual DOM</h1>
//     <p>{new Date().toLocaleTimeString()}</p>
//   </div>
// );
// },
// 1000);













