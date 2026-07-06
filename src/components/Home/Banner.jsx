import Image from 'next/image';
import React from 'react';

const Banner = () => {
    return (
        <div className='flex justify-between items-center flex-col-reverse md:flex-row'>
            <div className='space-y-4 flex-1'>
                <h1 className="text-6xl font-bold leading-20">Give your children A<br /><span className='text-primary'>beautiful future</span></h1>
                <h3 className="fond-medium text-2xl">Buy every product up to 15% discount   </h3>
                <button className="btn text-primary btn-outline">Explore products</button>
            </div>
            
                <Image className='flex-1 p-20'
                src={"/assets/hero.png"}
                alt='Buy every product up to 15% discount'
                width={500} height={400}
                ></Image>
            
        </div>
    );
};

export default Banner;