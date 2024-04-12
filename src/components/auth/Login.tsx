"use client";

import {FormEvent, useState} from 'react';
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
import {faEye, faEyeSlash} from '@fortawesome/free-solid-svg-icons';
import {useRouter} from 'next/navigation';
import axios from "axios";

interface User {
    access_token: string;
}

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const router = useRouter();

    function parseJwt(token: string): Record<string, unknown> | null {
        try {
            const base64Url = token.split('.')[1];
            const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
            const jsonPayload = atob(base64);
            return JSON.parse(jsonPayload);
        } catch (e) {
            return null;
        }
    }

    function handleToken(token: string, email: string): void {
        const decodedToken = parseJwt(token);

        localStorage.setItem('token', token);
        localStorage.setItem('email', email);
        if (decodedToken && typeof decodedToken === 'object' && 'role' in decodedToken) {
            const role = decodedToken.role;
            const id = decodedToken.id;
            const name = decodedToken.name;
            if (typeof id === 'number') {
                localStorage.setItem('id', id.toString())
                console.log(id);
            }
            if(typeof name === 'string'){
                localStorage.setItem('name', name)
            }
            if (typeof role === 'string') {
                localStorage.setItem('role', role);
                console.log(role);
                switch (role) {
                    case 'CATERING':
                        router.push('/dashboard/catering/profile');
                        break;
                    case 'PARENT':
                        router.push('/dashboard/parents/profile');
                        break;
                    case 'SCHOOL':
                        router.push('/dashboard/school/profile');
                        break;
                    case 'ADMIN':
                        router.push('/dashboard/admin/statistics');
                        break;
                    default:
                        throw Error('Incorrect role')
                }
            }
        }
    }

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        try {
            const res = await axios.post<User>(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/auth/login`, {
                email: username,
                password: password,
            });

            if (res.data.access_token) {
                handleToken(res.data.access_token, username);
            } else {
                throw new Error('Brak tokena w odpowiedzi');
            }
        } catch (error) {
            alert('Błąd logowania!');
            console.error(error);
        }
    };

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
                                        <img className="logo" src="images/svg/logo.svg" alt="FoodSchool Logo"/>
                                    </div>
                                    <div className='auth-form'>
                                        <h3 className="text-center login-text mb-4 fs-2">Log in</h3>

                                        <form onSubmit={handleSubmit}>
                                            <div className="form-group mb-3">
                                                <label className="mb-1 text-black">Email<span
                                                    className="required">*</span></label>
                                                <input type="email" className="form-control"
                                                       placeholder="email@gmail.com" value={username} onChange={(e) => {
                                                    setUsername(e.target.value)
                                                }}/>
                                            </div>

                                            <div className='pass mb-3'>
                                                <div className="form-group">
                                                    <label className="mb-1 text-black">Password<span
                                                        className="required">*</span></label>
                                                    <input type={showPassword ? 'text' : 'password'}
                                                           className="form-control" placeholder="Password"
                                                           value={password} onChange={(e) => {
                                                        setPassword(e.target.value)
                                                    }}/>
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

                                            <div className="form-row d-flex justify-content-between mt-4 mb-3">
                                                <a href="/forgotPassword">Forgot password?</a>
                                            </div>

                                            <div className="d-grid">
                                                <button
                                                    className="btn btn-primary fw-bold"
                                                    type="submit">Sign in
                                                </button>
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

export default Login;
