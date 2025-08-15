import AuthForm from '@/components/AuthForm';
import { signIn } from '@/lib/actions/auth';

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <AuthForm 
        type="login" 
        onSubmit={signIn}
        googleAuth={true}
      />
    </div>
  );
}