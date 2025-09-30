import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import RegisterForm from '../components/auth/RegisterForm';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { registerUser, clearError } from '../store/authSlice';
import { RegisterData } from '../types/auth';

const RegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { loading, error, isAuthenticated } = useAppSelector((state) => state.auth);

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    // Clear any previous errors when component mounts
    dispatch(clearError());
  }, [dispatch]);

  const handleRegister = async (userData: RegisterData) => {
    try {
      const result = await dispatch(registerUser(userData));
      
      if (registerUser.fulfilled.match(result)) {
        // Registration successful, user will be redirected by useEffect
        console.log('Registration successful');
      }
    } catch (error) {
      console.error('Registration failed:', error);
    }
  };

  return (
    <div className="register-page">
      <RegisterForm 
        onSubmit={handleRegister}
        loading={loading}
        error={error || undefined}
      />
    </div>
  );
};

export default RegisterPage;