import RegisterForm from '@/components/auth/RegisterForm';
import React from 'react';

const RegisterPage = () => {
    return (
        <section className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
            <RegisterForm />
        </section>
    );
};

export default RegisterPage;