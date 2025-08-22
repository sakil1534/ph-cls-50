import { sendEmailVerification, sendPasswordResetEmail, signInWithEmailAndPassword } from 'firebase/auth';
import React, { useRef, useState } from 'react';
import { Link } from 'react-router';
import { auth } from '../../../firbase/Firebase.init';

const Login = () => {
    const [errorMsg, setErrorMsg] = useState('');
    const [success, setSuccuss] = useState(false);
    const emailRef = useRef();

    const handleLogin = e => {
        e.preventDefault();
        const email = e.target.email.value;
        const password = e.target.password.value;

        console.log(email, password);
        // Reset 
        setErrorMsg('');
        setSuccuss(false);

        // Sign in firebase
        signInWithEmailAndPassword(auth, email, password)
            .then(result => {
                console.log(result.user);
                setSuccuss(true);
            })
            .catch(error => {
                setErrorMsg(error.message);
            });
    };

    const handleForgetPassword = () => {
        console.log(emailRef.current.value);
        const email = emailRef.current.value;
        setErrorMsg('');

        sendPasswordResetEmail(auth, email)
            .then(() => {
                alert('A password reset email send check your email');
            })
            .catch(error => {
                setErrorMsg(error.message);
            });
    };

    return (
        <div className="hero bg-base-200 min-h-screen">
            <div className="hero-content flex-col lg:flex-row-reverse">
                <div className="text-center lg:text-left">
                </div>
                <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                    <div className="card-body">
                        <h1 className="text-5xl font-bold">Login now!</h1>
                        <form onSubmit={handleLogin} className="fieldset">
                            <label className="label">Email</label>
                            <input type="email" name='email' ref={emailRef} className="input" placeholder="Email" />
                            <label className="label">Password</label>
                            <input type="password" name='password' className="input" placeholder="Password" />
                            <div onClick={handleForgetPassword}><a className="link link-hover">Forgot password?</a></div>
                            <button className="btn btn-neutral mt-4">Login</button>
                            {
                                errorMsg && <p className='text-red-600'>{errorMsg}</p>
                            }
                            {
                                success && <p className='text-blue-600'>Success You Login Account</p>
                            }

                            <p>New to this Website ? Please  <Link className='underline text-blue-600' to='/sing'>Sing-Up</Link> </p>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
