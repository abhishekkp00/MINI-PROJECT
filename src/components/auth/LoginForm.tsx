import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Link } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import AuthLayout from './AuthLayout';
import SocialLogin from './SocialLogin';
import { LoginCredentials } from '../../types/auth';
import './LoginForm.css';

const loginSchema = yup.object().shape({
  email: yup
    .string()
    .email('Please enter a valid email')
    .required('Email is required'),
  password: yup
    .string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
});

interface LoginFormProps {
  onSubmit: (data: LoginCredentials) => Promise<void>;
  loading?: boolean;
  error?: string;
}

const LoginForm: React.FC<LoginFormProps> = ({ onSubmit, loading = false, error }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isValid }
  } = useForm<LoginCredentials>({
    resolver: yupResolver(loginSchema),
    mode: 'onChange'
  });

  const handleFormSubmit = async (data: LoginCredentials) => {
    try {
      await onSubmit(data);
    } catch (err) {
      console.error('Login error:', err);
    }
  };

  return (
    <AuthLayout title="Welcome To KVP" subtitle="Create your account">
      <form onSubmit={handleSubmit(handleFormSubmit)} className="login-form">
        {error && (
          <div className="error-banner">
            <span>{error}</span>
          </div>
        )}

        <div className="input-group">
          <label htmlFor="email" className="input-label">
            E-mail
          </label>
          <input
            {...register('email')}
            type="email"
            id="email"
            className={`input-field ${errors.email ? 'input-error' : ''}`}
            placeholder="Vakopirtska@2002"
            autoComplete="email"
          />
          {errors.email && (
            <span className="error-message">{errors.email.message}</span>
          )}
        </div>

        <div className="input-group">
          <label htmlFor="password" className="input-label">
            Password
          </label>
          <div className="password-input-container">
            <input
              {...register('password')}
              type={showPassword ? 'text' : 'password'}
              id="password"
              className={`input-field password-input ${errors.password ? 'input-error' : ''}`}
              placeholder="6+ strong character"
              autoComplete="current-password"
            />
            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
              tabIndex={-1}
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
          {errors.password && (
            <span className="error-message">{errors.password.message}</span>
          )}
        </div>

        <div className="form-options">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="checkbox-input"
            />
            <span className="checkbox-custom"></span>
            Remember for 30 days
          </label>
          
          <Link to="/forgot-password" className="forgot-link">
            Forgot password
          </Link>
        </div>

        <button
          type="submit"
          className={`btn btn-primary login-button ${!isValid || loading ? 'disabled' : ''}`}
          disabled={!isValid || loading}
        >
          {loading ? (
            <>
              <div className="spinner"></div>
              Signing in...
            </>
          ) : (
            'Create an account'
          )}
        </button>

          <SocialLogin 
            onSocialLogin={(provider: string, userData: any) => {
              // Handle successful social login
              console.log(`${provider} login successful:`, userData);
              // You can dispatch a login action here if needed
            }}
            loading={loading}
          />        <div className="auth-switch">
          Don't have an account?{' '}
          <Link to="/register" className="auth-link">
            Sign Up
          </Link>
        </div>
      </form>
    </AuthLayout>
  );
};

export default LoginForm;