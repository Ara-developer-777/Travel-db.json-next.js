'use client'
import { useState, useEffect } from 'react';
import './slider.css';

export default function Slider({data}) {

    const [slide, setSlide] = useState(0);

    const controler = (index) => {
        setSlide(index);
    }

    useEffect(() => {
        const interval = setInterval(next, 5000)
        return () => clearInterval(interval)
    },[slide])

    const next = () => {
        if (slide >= data.length -1) {
            setSlide(0);
        } else {
            setSlide(prev => prev + 1);
        }
    }

    const prev = () => {
        if (slide <= 0) {
            setSlide(data.length - 1);
        } else {
            setSlide(prev => prev - 1);
        }
    }
    

  return (
    <div className="slider">
        <div>
            {
                data.map((elem, index) => (
                    <div key={elem.id} className={`slide ${slide === index ? 'active' : ''}`} style={{backgroundImage: `url(${elem.image.startsWith("./") ? "/" + elem.image.slice(2) : elem.image})`}}></div>
                ))
            }
        </div>

        <div className='arrow'>
            <img src='./slider/left.svg' onClick={prev}/>
            <img src='./slider/right.svg' onClick={next}/>
        </div>

        <div className='controlers'>
            {
                data.map((elem, index) => (
                    <div key={elem.id} className={`controler ${slide === index ? 'active' : ''}`} onClick={() => controler(index)}></div>
                ))
            }
        </div>
    </div>
  )
}
