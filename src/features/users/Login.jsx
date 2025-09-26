import React from 'react'
import { useNavigate } from 'react-router-dom';

function Login() {
  var [user, setUser] = React.useState({
    username:"jamesd",
    password:"jamesdpass"
  });
  var navigate = useNavigate();
  
  function LoginFn(){
    fetch('https://dummyjson.com/user/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...user,
        expiresInMins: 30,
  }),
  credentials:"include",
})
    .then(res => res.json())
    .then(data=>console.log("data",data));
      if(data.msg==='FAILURE'){
        alert("Invalid credentials")
      }
      else{
        for(var k in data){
          window.localStorage.setItem(k,data[k]);
        }
        navigate("/");

      }
  }
  return (
    <div>
        <h1>Login</h1>
        <input type="text" onChange={(e) => {setUser({...user, username:e.target.value})}}/>
        <br />
        <input type="password" onChange={(e) => {setUser({...user, password:e.target.value})}}/>
        <br />
        <button onClick={()=>{LoginFn()}}>Login</button>
    </div>
  )
}

export default Login; 