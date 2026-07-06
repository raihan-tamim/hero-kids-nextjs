import Logo from '@/components/buttons/Logo';
import React from 'react';

const loading = () => {
    return (
        <div className='flex flex-col gap-8 justify-center items-center min-h-screen'>
            <h1 className='text-5xl font-bold text-primary animate-pulse'>Loading....</h1> 
            <div className='animate-ping'>
                <Logo></Logo>
            </div>
        </div>
    );
};

export default loading;