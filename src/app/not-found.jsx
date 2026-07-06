import Link from 'next/link';
import React from 'react';
import { MdError } from 'react-icons/md';

const ErrorPage404 = () => {
    return (
        <div className='flex flex-col gap-8 justify-center items-center min-h-screen'>
            <MdError size={100} className='text-primary' />
            <h1 className="text-5xl font-bold">Page not found</h1>
            <Link href={"/"} className='btn btn-primary'>
                Go to home
            </Link>
        </div>
    );
};

export default ErrorPage404;