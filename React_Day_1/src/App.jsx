import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Home from './Home'
import About from './About'
// import Welcome from './components/Class Components/Welcome'
import Empolyee from './components/Class Components/Function Compoents/Employee'

function App() {
 
 
  return (
  <>

  <Empolyee name="Amit" salary="10000" dept="CS" />
  {/* <Welcome/> */}
   <Home/>
  <img src="https://thumbs.dreamstime.com/b/beautiful-architecture-17480882.jpg?w=768" alt=""  height={400} width={400} />
  <table border={1}>
    <thead>
      <tr>
      <th>ID</th>
      <th>Name</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>101</td>
        <td>Amit</td>
      </tr>
      <tr>
        <td>102</td>
        <td>Arpit</td>
      </tr><tr>
        <td>103</td>
        <td>Janhavi</td>
      </tr>
    </tbody>
  </table>
  <a href="https://www.youtube.com/">Click here for Youtube</a>
 <About/>
  <form action="">
    UserName : <br /> 
    <input type="text" placeholder='Enter your uname' /> <br /><br />
    Password : <br /> 
    <input type="password" placeholder='Enter your password' /> <br /><br />

    <button type='submit'>Login</button>
    
  </form>
  
  </>
  )

}

export default App
