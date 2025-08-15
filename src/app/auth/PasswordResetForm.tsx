'use client';

import { useFormState } from 'react-dom';

export default function PasswordResetForm({
  token,
  onSubmit,
}: {
  token: string;
  onSubmit: (prevState: any, formData: FormData) => Promise<any>;
}) {
  const [state, formAction] = useFormState(onSubmit, null);

  return (
    <div className="w-full max-w-md p-8 space-y-8 bg-white rounded-lg shadow">
      <h2 className="text-2xl font-bold text-center">Reset Password</h2>
      
      <form className="mt-8 space-y-6" action={formAction}>
        <input type="hidden" name="token" value={token} />
        
        {state?.error && (
          <div className="text-red-500 text-sm">{state.error}</div>
        )}

        <div className="space-y-4">
          <div>
            <label htmlFor="password">New Password</label>
            <input
              id="password"
              name="password"
              type="password"
              required
              className="w-full px-3 py-2 border rounded-md"
              minLength={6}
            />
          </div>

          <div>
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              required
              className="w-full px-3 py-2 border rounded-md"
              minLength={6}
            />
          </div>
        </div>

        <button type="submit" className="btn btn-primary w-full">
          Reset Password
        </button>
      </form>
    </div>
  );
}