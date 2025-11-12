import React, { forwardRef, useState, useEffect } from 'react';
import { EyeIcon, EyeOffIcon } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Checkbox } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { fetchloginData } from '../store/dashboard/reducer';
import login from '../assets/login.png';

const LoginPage = forwardRef(function ({ ...props }, ref) {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const loginInfo = useSelector((state) => state.loginData);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim() && password.trim()) {
      dispatch(
        fetchloginData({ email: email.trim(), password: password.trim() })
      );
    }
  };

  // Navigate to home page on successful login
  useEffect(() => {
    if (loginInfo.data && !loginInfo.isLoading && !loginInfo.error) {
      navigate('/dashboard');
    }
  }, [loginInfo.data, loginInfo.isLoading, loginInfo.error, navigate]);

  return (
    <div className='flex flex-col lg:flex-row mx-auto h-screen p-5 w-[90%]'>
      <div className='w-1/2'>
        <img
          src={login}
          alt='Login'
          className='hidden lg:block w-full object-fit lg:h-full rounded-lg lg:rounded-r-[10px]'
        />
      </div>

      <div className='flex flex-col justify-center items-center w-full lg:w-[50%] px-6 py-12'>
        <div className='w-full max-w-md'>
          <h3 className='text-[#002862] font-bold text-[24px] font-inter px-48 py-5'>
            VDR
          </h3>
          <h3 className='text-3xl font-bold text-center mb-2'>Welcome Back!</h3>
          <p className='text-center text-gray-600 mb-8'>
            Enter your email and password to access your account.
          </p>

          {/* Error Display */}
          {loginInfo.error && (
            <div className='mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-md'>
              {loginInfo.error.message || 'Login failed. Please try again.'}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className='mb-4'>
              <label className='block mb-1'>Email/User Name</label>
              <Input
                type='text'
                placeholder='Enter your email or username'
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className='w-full h-[56px] rounded-[10px] p-[16px] bg-[#F5F5F5] border-[#F5F5F5]'
                required
              />
            </div>

            <div className='mb-4'>
              <label className='block mb-1'>Password</label>
              <div className='relative'>
                <Input
                  type={showPassword ? 'text' : 'password'}
                  placeholder='Enter your password'
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  ref={ref}
                  {...props}
                  className='w-full h-[56px] rounded-[10px] p-[16px] pr-12 bg-[#F5F5F5] border-[#F5F5F5]'
                  required
                />
                <Button
                  type='button'
                  variant='ghost'
                  size='sm'
                  className='absolute top-1/2 right-3 -translate-y-1/2 h-8 w-8 p-0 hover:bg-transparent'
                  onClick={() => setShowPassword((prev) => !prev)}
                >
                  {showPassword ? (
                    <EyeIcon className='w-4 h-4 text-[#6B6B6B]' />
                  ) : (
                    <EyeOffIcon className='w-4 h-4 text-[#6B6B6B]' />
                  )}
                  <span className='sr-only'>
                    {showPassword ? 'Hide password' : 'Show password'}
                  </span>
                </Button>
              </div>
            </div>
            <div className='flex items-center justify-between mb-4'>
              <div className='flex items-center'>
                <Checkbox />
                <span className='py-2 text-[#282828] text-[14px]'>
                  Remember me
                </span>
              </div>
            </div>

            <Button
              type='submit'
              disabled={loginInfo.isLoading}
              className='w-full h-[56px] rounded-[10px] bg-[#1E64C8] text-white mt-10 disabled:bg-gray-400'
            >
              {loginInfo.isLoading ? 'Logging in...' : 'Login'}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
});

export default LoginPage;
