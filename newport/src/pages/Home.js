import React from 'react';
import spinnyVideo from '../assets/spinny.mp4';

function Home() {
    return (
        <div className='page-wrapper'>
            <div className='flex-wrapper'>
                <div className='video-wrapper'>
                    <video autoPlay loop muted className='enter-video' src={spinnyVideo}/>
                </div>
                <div className='video-wrapper'>
                    <video autoPlay loop muted className='enter-video' src={spinnyVideo}/>
                </div>
            </div>
        </div>
    );
}

export default Home;