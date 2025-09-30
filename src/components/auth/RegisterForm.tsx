import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Link } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import AuthLayout from './AuthLayout';
import SocialLogin from './SocialLogin';
import { RegisterData } from '../../types/auth';
import './RegisterForm.css';

const registerSchema = yup.object().shape({
  firstName: yup
    .string()
    .min(2, 'First name must be at least 2 characters')
    .max(50, 'First name cannot exceed 50 characters')
    .required('First name is required'),
  lastName: yup
    .string()
    .min(2, 'Last name must be at least 2 characters')
    .max(50, 'Last name cannot exceed 50 characters')
    .required('Last name is required'),
  email: yup
    .string()
    .email('Please enter a valid email')
    .required('Email is required'),
  password: yup
    .string()
    .min(6, 'Password must be at least 6 characters')
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
      'Password must contain at least one uppercase letter, one lowercase letter, and one number'
    )
    .required('Password is required'),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref('password')], 'Passwords must match')
    .required('Please confirm your password'),
});

interface RegisterFormProps {
  onSubmit: (data: RegisterData) => Promise<void>;
  loading?: boolean;
  error?: string;
}

const RegisterForm: React.FC<RegisterFormProps> = ({ onSubmit, loading = false, error }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isValid }
  } = useForm<RegisterData>({
    resolver: yupResolver(registerSchema),
    mode: 'onChange'
  });

  const handleFormSubmit = async (data: RegisterData) => {
    if (!acceptTerms) {
      return;
    }
    
    try {
      await onSubmit(data);
    } catch (err) {
      console.error('Registration error:', err);
    }
  };

  return (
    <AuthLayout title="Welcome To Project Sync" subtitle="Create your account and start collaborating">
      <form onSubmit={handleSubmit(handleFormSubmit)} className="register-form">
        {error && (
          <div className="error-banner">
            <span>{error}</span>
          </div>
        )}

        <div className="name-inputs">
          <div className="input-group half-width">
            <label htmlFor="firstName" className="input-label">
              First Name
            </label>
            <input
              {...register('firstName')}
              type="text"
              id="firstName"
              className={`input-field ${errors.firstName ? 'input-error' : ''}`}
              placeholder="John"
              autoComplete="given-name"
            />
            {errors.firstName && (
              <span className="error-message">{errors.firstName.message}</span>
            )}
          </div>

          <div className="input-group half-width">
            <label htmlFor="lastName" className="input-label">
              Last Name
            </label>
            <input
              {...register('lastName')}
              type="text"
              id="lastName"
              className={`input-field ${errors.lastName ? 'input-error' : ''}`}
              placeholder="Doe"
              autoComplete="family-name"
            />
            {errors.lastName && (
              <span className="error-message">{errors.lastName.message}</span>
            )}
          </div>
        </div>

        <div className="input-group">
          <label htmlFor="email" className="input-label">
            E-mail
          </label>
          <input
            {...register('email')}
            type="email"
            id="email"
            className={`input-field ${errors.email ? 'input-error' : ''}`}
            placeholder="john.doe@example.com"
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
              autoComplete="new-password"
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

        <div className="input-group">
          <label htmlFor="confirmPassword" className="input-label">
            Confirm Password
          </label>
          <div className="password-input-container">
            <input
              {...register('confirmPassword')}
              type={showConfirmPassword ? 'text' : 'password'}
              id="confirmPassword"
              className={`input-field password-input ${errors.confirmPassword ? 'input-error' : ''}`}
              placeholder="Repeat password"
              autoComplete="new-password"
            />
            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              tabIndex={-1}
            >
              {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
          {errors.confirmPassword && (
            <span className="error-message">{errors.confirmPassword.message}</span>
          )}
        </div>

        <div className="terms-section">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={acceptTerms}
              onChange={(e) => setAcceptTerms(e.target.checked)}
              className="checkbox-input"
            />
            <span className="checkbox-custom"></span>
            I agree to the{' '}
            <Link to="/terms" className="terms-link">
              Terms of Service
            </Link>
            {' '}and{' '}
            <Link to="/privacy" className="terms-link">
              Privacy Policy
            </Link>
          </label>
        </div>

        <button
          type="submit"
          className={`btn btn-primary register-button ${!isValid || !acceptTerms || loading ? 'disabled' : ''}`}
          disabled={!isValid || !acceptTerms || loading}
        >
          {loading ? (
            <>
              <div className="spinner"></div>
              Creating account...
            </>
          ) : (
            'Create account'
          )}
        </button>

          <SocialLogin 
            onSocialLogin={(provider: string, userData: any) => {
              // Handle successful social login
              console.log(`${provider} registration successful:`, userData);
              // You can dispatch a login action here if needed
            }}
            loading={loading}
          />        <div className="auth-switch">
          Already have an account?{' '}
          <Link to="/login" className="auth-link">
            Sign In
          </Link>
        </div>
      </form>
    </AuthLayout>
  );
};

export default RegisterForm;