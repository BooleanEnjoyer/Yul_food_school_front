"use client"; 
import { FormEvent, useState } from 'react';
import axios from "axios";
interface User {
  access_token: string;
}
const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [checkEmail, setCheckEmail] = useState(false);
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
        const res = await axios.post<User>(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/auth/forgot-password`, {
            email: email,
        });
        setCheckEmail(true)

    } catch (error) {
        alert('Błędny email!');
        console.error(error);
    }
  };



  return (
    <div className="container-fluid ps-md-0">
      <div className="row g-0">
        <div className="d-none d-md-flex col-md-4 col-lg-6 bg-image"></div>
        <div className="col-md-8 col-lg-6">
          <div className="login d-flex align-items-center py-5">
            <div className="container">
              <div className="row">
                <div className="col-md-9 col-lg-8 mx-auto">

                  <div className="row justify-content-center px-3 mb-3">
                    <img className="logo" src="images/svg/logo.svg" alt="FoodSchool Logo" />
                  </div>
                  <div className='auth-form'>
                    
                    {checkEmail ? <h3 className="text-center login-text mb-4 fs-2">Check your email</h3> : <h3 className="text-center login-text mb-4 fs-2">Forgot password</h3>} 
                    <form onSubmit={handleSubmit}>
                    <div className="form-group mb-3">
                        <label className="mb-1 text-black">Email<span className="required">*</span></label>
                        <input type="email" className="form-control" placeholder="email@gmail.com" value={email} onChange={(e) => {
                                                    setEmail(e.target.value)}}/>
                      </div>
                      
                      <div className="d-grid">
                        <button className="btn btn-primary fw-bold mb-2" type="submit">Remind password</button>
                      <a href="/login/" className="btn btn-primary fw-bold mb-2">Back to login</a>
                      </div>
                      
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

  )
}

export default ForgotPassword;
