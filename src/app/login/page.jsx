import LoginForm from '@/components/auth/LoginForm';
import React from 'react';

const LoginPage = () => {
    return (
        <section className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
            <LoginForm />
        </section>
    );
};

export default LoginPage;