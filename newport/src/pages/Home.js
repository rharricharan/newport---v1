import React from 'react';
import spinnyVideo from '../assets/spinny.mp4';
import rhVideo from '../assets/rh.mp4';
import blueVideo from '../assets/blueCircle.mp4';
import './styles/home.css';
import Clock from '../components/Clock';

function Home() {
    const directHome = () => {
        // Refresh the current page to return to Home
        window.location.reload();
    }

    return (
        <div className='page-wrapper'>
            <div className='flex-wrapper'>
                <div className='video-wrapper'>
                    <video autoPlay loop muted className='enter-video' src={blueVideo}/>
                </div>
                <div className='side-selector'>
                    <div className='selector-wrapper'>
                        <div className='selector-header'>
                            <div className="name-link-container">
                                <a onClick={directHome} className='selector-header-link'>
                                    Ryan Harricharan
                                </a>
                                <span className="name-tooltip">hey, im ryan 👋</span>
                            </div>
                            <Clock />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Home;