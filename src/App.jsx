import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'


function Lo(){
  return(
  <>
  <div className="part">
  <div className='part1'>
    <div className="p1">
  <p> Start Your  </p>
  <p> Journey  </p>
  <p>With Us </p></div>
  
  
  
</div>
  <div className='part2'>
  <h1>Welcome Back</h1><br/>
  <form action="" className='form'>
    <label htmlFor="">Email</label><br/>
    <input type="email" placeholder='yyy@gmai.com' /><br/>
        <label htmlFor="">Password</label><br/>
      <input type="text" placeholder='Enter your password' /><br/>
      <input type="checkBox" id='i1' />
      
    
      <label htmlFor="" >Remember me</label><br/>
      <p id='p4'>Forget password</p>
     <button>Sign in</button><br/>
     <p>or</p>
     <button>Sign in with Google</button><br/>
  </form>
  <p id='p2'>Dont have an account ?<p id='p3'> Sign up </p></p>



  </div>
  
  
  </div>
  </>)
}
export default Lo