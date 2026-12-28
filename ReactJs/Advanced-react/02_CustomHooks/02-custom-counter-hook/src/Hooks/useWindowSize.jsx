// Custom Hook for Window Size
// Suppose we want to know the browser window's width and height.

import { useState, useEffect } from "react";

function useWindowSize(){
    const [size, setSize]= useState({
     width: window.innerWidth,
     height : window.innerHeight

    });


    useEffect(()=>{
     
        const handelResize=()=>{
            setSize({
                width: window.innerWidth,
                height : window.innerHeight
            });
        };

        window.addEventListener('resize', handelResize);
        return ()=>{
            window.removeEventListener('resize', handelResize);
        }
    },[])


    return size;
    
}

export default useWindowSize;