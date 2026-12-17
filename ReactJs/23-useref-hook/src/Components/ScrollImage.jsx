import React, { useRef } from 'react'
import bella from '../assets/bella1.webp';
import Sweety from '../assets/Sweety2.jpg';
import charlie from '../assets/Charlie3.jpg';
import './style.css'


const ScrollImage = () => {

    let imageRef = useRef(0);

    function scrollToIndex(index){
     const listNode = imageRef.current;
     let imgNode= listNode.querySelectorAll('li > img')[index]
      imgNode.scrollIntoView({
        behavior: 'smooth',
      block: 'nearest',
      inline: 'center'
      })
    }
  return (
    <div>
        <br /><br />
<nav>
        <button onClick={() => scrollToIndex(0)}>Bella</button>
        <button  onClick={() => scrollToIndex(1)}>Sweety</button>
        <button   onClick={() => scrollToIndex(2)}>Charlie</button>
</nav>

        <ul className='img' ref={imageRef}>
            <li>
                <img src={bella} alt="bella" />
            </li>
            <li>
                <img src={Sweety} alt="sweety" />
            </li>
            <li>
                <img src={charlie} alt="charlie" />
            </li>
        </ul>
    </div>
  )
}

export default ScrollImage