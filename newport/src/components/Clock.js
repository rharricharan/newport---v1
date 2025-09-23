import React, { useState, useEffect } from 'react';
import './Clock.css';

function Clock() {
    const [currentTime, setCurrentTime] = useState(new Date());
    const [showDropdown, setShowDropdown] = useState(false);
    const [settings, setSettings] = useState({
        timeFormat: '12h', // 12h or 24h
        showSeconds: false,
        theme: 'light',    // light or dark
        clockSize: 'medium' // small, medium, large
    });

    // Update time every second
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTime(new Date());
        }, 1000);
        
        return () => {
            clearInterval(timer);
        };
    }, []);

    const formatTime = () => {
        // Convert to EST
        const estTime = new Date(currentTime.toLocaleString('en-US', { timeZone: 'America/New_York' }));
        
        let hours = estTime.getHours();
        const minutes = estTime.getMinutes().toString().padStart(2, '0');
        const seconds = estTime.getSeconds().toString().padStart(2, '0');
        let period = '';
        
        if (settings.timeFormat === '12h') {
            period = hours >= 12 ? ' PM' : ' AM';
            hours = hours % 12 || 12; // Convert to 12-hour format
        }
        
        const timeString = settings.showSeconds 
            ? `EST ${hours}:${minutes}:${seconds}${period}`
            : `EST ${hours}:${minutes}${period}`;
            
        return timeString;
    };

    const toggleDropdown = () => {
        setShowDropdown(!showDropdown);
    };

    const updateSetting = (key, value) => {
        setSettings({
            ...settings,
            [key]: value
        });
    };

    return (
        <div className='clock-container'>
            <a onClick={toggleDropdown} className={`selector-header-link clock-display ${settings.clockSize}`}>
                {formatTime()}
            </a>
            
            {showDropdown && (
                <div className='settings-dropdown'>
                    <div className='setting-item'>
                        <span>Time Format</span>
                        <div className='setting-options'>
                            <button 
                                className={settings.timeFormat === '12h' ? 'active' : ''}
                                onClick={() => updateSetting('timeFormat', '12h')}>
                                12h
                            </button>
                            <button 
                                className={settings.timeFormat === '24h' ? 'active' : ''}
                                onClick={() => updateSetting('timeFormat', '24h')}>
                                24h
                            </button>
                        </div>
                    </div>
                    
                    <div className='setting-item'>
                        <span>Show Seconds</span>
                        <div className='setting-options'>
                            <button 
                                className={settings.showSeconds ? 'active' : ''}
                                onClick={() => updateSetting('showSeconds', true)}>
                                On
                            </button>
                            <button 
                                className={settings.showSeconds ? '' : 'active'}
                                onClick={() => updateSetting('showSeconds', false)}>
                                Off
                            </button>
                        </div>
                    </div>
                    
                    <div className='setting-item'>
                        <span>Theme</span>
                        <div className='setting-options'>
                            <button 
                                className={settings.theme === 'light' ? 'active' : ''}
                                onClick={() => updateSetting('theme', 'light')}>
                                Light
                            </button>
                            <button 
                                className={settings.theme === 'dark' ? 'active' : ''}
                                onClick={() => updateSetting('theme', 'dark')}>
                                Dark
                            </button>
                        </div>
                    </div>
                    
                    <div className='setting-item'>
                        <span>Clock Size</span>
                        <div className='setting-options'>
                            <button 
                                className={settings.clockSize === 'small' ? 'active' : ''}
                                onClick={() => updateSetting('clockSize', 'small')}>
                                Small
                            </button>
                            <button 
                                className={settings.clockSize === 'medium' ? 'active' : ''}
                                onClick={() => updateSetting('clockSize', 'medium')}>
                                Medium
                            </button>
                            <button 
                                className={settings.clockSize === 'large' ? 'active' : ''}
                                onClick={() => updateSetting('clockSize', 'large')}>
                                Large
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Clock;