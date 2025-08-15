'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { ReactNode } from 'react';

type FormState = {
  error?: string;
  fieldErrors?: {
    name?: string[];
    email?: string[];
    password?: string[];
    confirmPassword?: string[];
  };
};

type AuthFormProps = {
  type: 'login' | 'register';
  action: (prevState: FormState, formData: FormData) => Promise<FormState>;
};

const SubmitButton = ({ children }: { children: ReactNode }) => {
  const { pending } = useFormStatus();
  
  return (
    <button 
      type="submit" 
      className="btn btn-primary w-full mt-6"
      disabled={pending}
      aria-disabled={pending}
    >
      {pending ? 'Processing...' : children}
    </button>
  );
};

export default function AuthForm({ type, action }: AuthFormProps) {
  const [state, formAction] = useFormState(action, {
    error: '',
    fieldErrors: {},
  });

  return (
    <form action={formAction} className="space-y-4">
      {type === 'register' && (
        <div className="form-control">
          <label htmlFor="name" className="label">
            <span className="label-text">Full Name</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            className="input input-bordered w-full"
            aria-describedby="name-error"
          />
          {state?.fieldErrors?.name && (
            <p id="name-error" className="text-error text-sm mt-1">
              {state.fieldErrors.name[0]}
            </p>
          )}
        </div>
      )}

      <div className="form-control">
        <label htmlFor="email" className="label">
          <span className="label-text">Email</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="input input-bordered w-full"
          aria-describedby="email-error"
        />
        {state?.fieldErrors?.email && (
          <p id="email-error" className="text-error text-sm mt-1">
            {state.fieldErrors.email[0]}
          </p>
        )}
      </div>

      <div className="form-control">
        <label htmlFor="password" className="label">
          <span className="label-text">Password</span>
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          minLength={6}
          className="input input-bordered w-full"
          aria-describedby="password-error"
        />
        {state?.fieldErrors?.password && (
          <p id="password-error" className="text-error text-sm mt-1">
            {state.fieldErrors.password[0]}
          </p>
        )}
      </div>

      {type === 'register' && (
        <div className="form-control">
          <label htmlFor="confirmPassword" className="label">
            <span className="label-text">Confirm Password</span>
          </label>
          <input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            required
            minLength={6}
            className="input input-bordered w-full"
            aria-describedby="confirmPassword-error"
          />
          {state?.fieldErrors?.confirmPassword && (
            <p id="confirmPassword-error" className="text-error text-sm mt-1">
              {state.fieldErrors.confirmPassword[0]}
            </p>
          )}
        </div>
      )}

      {state?.error && (
        <div className="alert alert-error mt-4">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="stroke-current shrink-0 h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <span>{state.error}</span>
        </div>
      )}

      <SubmitButton>
        {type === 'login' ? 'Sign In' : 'Create Account'}
      </SubmitButton>
    </form>
  );
}