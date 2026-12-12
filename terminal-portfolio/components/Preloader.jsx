import React from 'react'
import { useEffect } from "react";

const Preloader = () => {
    useEffect(() => {
        document.body.style.overflowY = "hidden";
        const preloader = document.getElementById("preloader");
        setInterval(() => {
            if (preloader) {
                preloader.style.display = 'none';
                document.body.style.overflowY = "overlay";
            }
        }, 3000);
    }, []);

    return (
        <div id="preloader" className='preloader w-full h-full gap-4 fixed top-0 left-0 right-0 bottom-0 bg-background-default  z-[100000000000]'>
            <div className='w-full h-full bg-th-background-paper flex items-center justify-center'>
                <div className='animate-float'>
                    <div className="p-2 border-8 border-th-primary animate-pulse rounded-full">
                        <div className="w-[40px] h-[40px] bg-th-secondary rounded-full">
                        </div>
                    </div>
                </div>
            </div>
        </div>

    )
}

export default Preloader