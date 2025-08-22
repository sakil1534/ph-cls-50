import { createUserWithEmailAndPassword } from 'firebase/auth';
import React, { useState } from 'react';
import { auth } from '../../firbase/Firebase.init';
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Link } from 'react-router';


const Register = () => {
  const [errorMsg,setErrorMsg]=useState('');
  const [succuss,setSuccuss]=useState(false);
    const [showPassword,setShowPassword]=useState(false);

const handleRegister= e=>{
    e.preventDefault();
    const email=e.target.email.value;
    const password=e.target.password.value;
    const terms=e.target.terms.checked;
    console.log(email,password,terms)
    setSuccuss(false)
    setErrorMsg('')

  // Terms Condition
  if(!terms){
    setErrorMsg('Please Accept You Terms Condition')
    return
  }

    //password validate
    const passwordExpRsg= /(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}/;
    if (passwordExpRsg.test(password)===false){
      setErrorMsg('password must have lowercase one uppercase one digit and 6 characters or longer')
    }



    //firebase
    createUserWithEmailAndPassword(auth,email,password)
    .then(result=>{
        console.log(result)
        setSuccuss(true)
    })
    .catch(error=>{
console.log(error)
setErrorMsg(error.message)
    })
}

    return (
       <div className="hero bg-base-200 min-h-screen">
  <div className="hero-content flex-col lg:flex-row-reverse">
    <div className="text-center lg:text-left">
     
     
    </div>
    <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
      <div className="card-body">
         <h1 className="text-5xl font-bold">Sing----up!</h1>
        <form onSubmit={handleRegister} className="fieldset">
    
          <label className="label">Email</label>
          <input type="email" name='email' className="input" placeholder="Email" />
          <label className="label">Password</label>
  <div className='relative'>
          <label className="input validator">
  <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
    <g
      strokeLinejoin="round"
      strokeLinecap="round"
      strokeWidth="2.5"
      fill="none"
      stroke="currentColor"
    >
      <path
        d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"
      ></path>
      <circle cx="16.5" cy="7.5" r=".5" fill="currentColor"></circle>
    </g>
  </svg>
  <input
    type={showPassword ? 'text' : 'password'}
    name='password'
    required
    placeholder="Password"
    minLength="8"
    pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}"
    title="Must be more than 8 characters, including number, lowercase letter, uppercase letter"
  />
</label>

<button onClick={()=>setShowPassword(!showPassword)} className='absolute top-4 right-4'>
  {
    showPassword ? <FaEyeSlash /> : <FaEye />
  }
  </button>
  </div>
  
  <label className="label">
    <input type="checkbox" name='terms' defaultChecked className="checkbox" />
Accept You Terms Conditions
  </label>
<p className="validator-hint hidden">
  Must be more than 8 characters, including
  <br />At least one number <br />At least one lowercase letter <br />At least one uppercase letter
</p>
          <div><a className="link link-hover">Forgot password?</a></div>
          <button  className="btn btn-neutral mt-4">
            Sing-Up
          </button>
          <p>Already have a  account   <Link className='underline text-blue-600' to='/login'>Login</Link> </p>
     
        </form>
        {errorMsg && <p className='text-red-500'>{errorMsg}</p>}
        {succuss && <p className='text-blue-500'>Account Created successfully</p>}
      </div>
    </div>
  </div>
</div>
    );
};

export default Register;