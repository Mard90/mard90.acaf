import React, { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { Loader2 } from 'lucide-react';

const AdminCallback = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { login } = useAuth();

  useEffect(() => {
    const token = searchParams.get('token');
    if (token) {
      login(token);
      navigate('/admin', { replace: true });
    } else {
      navigate('/admin/login', { replace: true });
    }
  }, [searchParams, login, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[hsl(40,30%,98%)]">
      <div className="text-center">
        <Loader2 className="w-8 h-8 animate-spin text-[hsl(340,65%,47%)] mx-auto mb-4" />
        <p className="text-muted-foreground">A processar autenticação...</p>
      </div>
    </div>
  );
};

export default AdminCallback;
