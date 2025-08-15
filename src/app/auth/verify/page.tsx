import { verifyEmail } from '@/lib/actions/auth';
import VerifyEmail from '@/components/VerifyEmail';

export default async function VerifyPage({
  searchParams,
}: {
  searchParams: { token: string }
}) {
  const result = await verifyEmail(searchParams.token);
  
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <VerifyEmail success={result.success} error={result.error} />
    </div>
  );
}