import AuthForm from '@/components/AuthForm';
import { signUp } from '@/lib/actions/auth';

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <AuthForm 
        type="register" 
        onSubmit={signUp}
        googleAuth={true}
      />
    </div>
  );
}