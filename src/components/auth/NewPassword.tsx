"use client";
import { FormEvent, useEffect, useState } from 'react';
import axios, { AxiosError } from 'axios';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons';
// import { useRouter } from 'next/router';
interface User {
  access_token: string;
}
const NewPassword = () => {

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [similarPasswords, setSimilarPasswords] = useState(true);
  const [backToLogin, setBackToLogin] = useState(false);
  const [similarToOld, setSimilarToOld] = useState(false);


  function parseTokenFromURL() {
    if (typeof window !== 'undefined') {

      const pathname = window.location.pathname;
      const parts = pathname.split('/');
      const token = parts[parts.length - 1];
      return token;
    }
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (password === confirmPassword) {
      setSimilarPasswords(true)
      try {
        const token = parseTokenFromURL();
        console.log(token);
        const res = await axios.post<User>(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/auth/reset-password`, {
          token: token,
          new_password: password,
        });
        if (res.status === 200) {
          setBackToLogin(true);
          setSimilarToOld(false);
        }
      } catch (error:unknown) {
        if (axios.isAxiosError(error)) {
          console.error("axios");
          const axiosError = error as AxiosError;
          if(axiosError.response){
            if(axiosError.response.status==400){
            setSimilarToOld(true)
            alert('Hasło jest takie same jak poprzednie!');
          }
          }
        }
          else{
            alert('Błąd zmiany hasła!');
          }
        console.error(error);
      }
    } 
    else {
      setSimilarPasswords(false)
      setSimilarToOld(false)
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };
  const toggleConfirmPasswordVisibility = () => {
    setShowConfirmPassword(!showConfirmPassword);
  };

  useEffect(() => {
  setSimilarToOld(false);
}, []);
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
                    <img className="logo" src="../images/svg/logo.svg" alt="FoodSchool Logo" />
                  </div>
                  <div className='auth-form'>
                    <h3 className="text-center login-text mb-4 fs-2">{backToLogin ? 'Succes!!' : 'Change password'}</h3>
                    <form onSubmit={handleSubmit}>
                      <div className='pass mb-3'>
                        {backToLogin ? '' :
                          <div className="form-group">
                            <label className="mb-1 text-black">New password<span className="required">*</span></label>
                            <input type={showPassword ? 'text' : 'password'} className="form-control" placeholder="Password" value={password} onChange={(e) => {
                              setPassword(e.target.value)
                            }} />
                            <span className='pass-faeye'>
                              <FontAwesomeIcon
                                icon={showPassword ? faEyeSlash : faEye}
                                style={{
                                  marginLeft: '250px',
                                  cursor: 'pointer'
                                }}
                                onClick={togglePasswordVisibility}
                              />
                            </span>
                          </div>
                        }
                      </div>
                      {backToLogin ? '':

                      <div className='pass mb-3'>
                        <div className="form-group">
                          <label className="mb-1 text-black">Repeat password<span className="required">*</span></label>
                          <input type={showConfirmPassword ? 'text' : 'password'} className="form-control" placeholder="Password" value={confirmPassword} onChange={(e) => {
                            setConfirmPassword(e.target.value)
                          }} />
                          <span className='pass-faeye'>
                            <FontAwesomeIcon
                              icon={showConfirmPassword ? faEyeSlash : faEye}
                              style={{
                                marginLeft: '250px',
                                cursor: 'pointer'
                              }}
                              onClick={toggleConfirmPasswordVisibility}
                            />
                          </span>
                        </div>
                      </div>
}
                      <div className="d-grid">
                        {backToLogin ? <a href="/login/" className="btn btn-lg btn-primary btn-login text-uppercase fw-bold mb-2">Back to login</a> :<button className="btn btn-lg btn-primary btn-login text-uppercase fw-bold mb-2" type="submit">Change password</button>}
                      </div>
                      {!similarPasswords ? <label className="mb-1 text-black">Passwords must be similar!</label> : ''}
                      {similarToOld ? <label className="mb-1 text-black">That is old password!</label> : ''}
                            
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

export default NewPassword;
