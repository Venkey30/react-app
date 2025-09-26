import { useState } from 'react';
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css';
import {Navbar} from "./navbar";
import  Banner  from './Banner';
import Counter from './Counter';
import {products} from './products.json';
import {useEffect} from 'react';
import Products from "./products";
import { Outlet, Link, Navigate} from 'react-router-dom';
import Categories from './Categories';
import { useNavigate } from 'react-router-dom';




function App() {
  let navigate = useNavigate();
  useEffect(()=>{
    if(window.localStorage.getItem("token")){
      navigate("/")
    }
    else{
      navigate("/login");
    }
  },[]);
  function logout(){
    window.localStorage.clear();
    navigate("/login");
  }
  /* console.log("App Component Rendered");

  useEffect(()=>{
    console.log("App Component Mounted");
  },[]);

  useEffect(()=>{
    console.log("App Component Updated");
  },[]); */
  //console.log(products);

  /* function abc(c){
    alert(c);
  } */
  
  return (
    < div className="border border-3 border-success p-2 m-2">
      {/* <Navbar></Navbar>
      <Banner></Banner> */}
      {/* <h1>App Component</h1> */}
      {/* <h1>Master Branch</h1> */}
      {/* <Products></Products> */}
      {/* <Counter a={200} s={5} p={abc}></Counter>
      <Counter a={100} s={100} p={abc}></Counter> */}

      {/* <Counter a={10} s={20}></Counter> */}
      {/* <Counter a={50} s={40}></Counter> */}

      <div id='navbar'>
        <ul>
           <li>
            <Link to="/home">Home</Link>
            <li>
              <Link to="/aboutus">Know More About Us</Link>
            </li>
            <li>
              <Link to="/courses">Know More About Technologies</Link>
            </li>
            <li>
              <Link to="/contactus">Know More About Contact Us</Link>
            </li>
            <li>
              <button onClick= {()=>{logout()}} className="btn btn-danger btn-sm">Logout</button>
            </li>
          </li>
        </ul>
      </div>
      <div>
        <Categories></Categories>
      </div>

        <div>
          <Outlet></Outlet>
        </div>
    </div>
    
  );
}

export default App;

//app ane function ni component antam
