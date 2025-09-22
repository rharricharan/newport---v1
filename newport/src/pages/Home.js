import React from 'react';
import spinnyVideo from '../assets/spinny.mp4';
import './styles/home.css';

function Home() {
    return (
        <div className='page-wrapper'>
            <div className='flex-wrapper'>
                <div className='video-wrapper'>
                    <video autoPlay loop muted className='enter-video' src={spinnyVideo}/>
                </div>
                <div className='side-selector'>
                    <div className='selector-wrapper'>
                        
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Home;