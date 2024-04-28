"use client"; 

import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons';

const ChangePassword = () => {

  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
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
                    <h3 className="text-center login-text mb-4 fs-2">Change password</h3>

                    <form action="index.html">
                      <div className='pass mb-3'>
                        <div className="form-group">
                          <label className="mb-1 text-black">Old password<span className="required">*</span></label>
                          <input type={showPassword ? 'text' : 'password'} className="form-control" placeholder="Password" />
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
                      </div>
                      <div className='pass mb-3'>
                        <div className="form-group">
                          <label className="mb-1 text-black">New password<span className="required">*</span></label>
                          <input type={showPassword ? 'text' : 'password'} className="form-control" placeholder="Password" />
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
                      </div>

                      <div className='pass mb-3'>
                        <div className="form-group">
                          <label className="mb-1 text-black">Repeat password<span className="required">*</span></label>
                          <input type={showPassword ? 'text' : 'password'} className="form-control" placeholder="Password" />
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
                      </div>
                      <div className="d-grid">
                        <button className="btn btn-lg btn-primary btn-login text-uppercase fw-bold mb-2" type="submit">Change password</button>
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

export default ChangePassword;
