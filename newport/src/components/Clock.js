import React, { useState, useEffect, useRef } from 'react';
import './Clock.css';

function Clock() {
    const [currentTime, setCurrentTime] = useState(new Date());
    const [showDropdown, setShowDropdown] = useState(false);
    const [dropdownAnimation, setDropdownAnimation] = useState('');
    const dropdownRef = useRef(null);
    const clockRef = useRef(null);
    const [settings, setSettings] = useState({
        timeFormat: '12h', // 12h or 24h
        showSeconds: false,
        theme: 'light',    // light or dark
        clockSize: 'small' // small, medium, large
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

    // Handle click outside to close dropdown
    useEffect(() => {
        function handleClickOutside(event) {
            if (dropdownRef.current && 
                !dropdownRef.current.contains(event.target) && 
                !clockRef.current.contains(event.target)) {
                closeDropdown();
            }
        }

        // Add event listener when dropdown is shown
        if (showDropdown) {
            document.addEventListener('mousedown', handleClickOutside);
        }
        
        // Clean up the event listener
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [showDropdown]);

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

    const openDropdown = () => {
        setDropdownAnimation('dropdown-enter');
        setShowDropdown(true);
    };

    const closeDropdown = () => {
        setDropdownAnimation('dropdown-exit');
        setTimeout(() => {
            setShowDropdown(false);
        }, 300); // Match this with CSS animation duration
    };

    const toggleDropdown = () => {
        if (showDropdown) {
            closeDropdown();
        } else {
            openDropdown();
        }
    };

    const updateSetting = (key, value) => {
        setSettings({
            ...settings,
            [key]: value
        });
    };

    return (
        <div className='clock-container'>
            <a 
                ref={clockRef}
                onClick={toggleDropdown} 
                className={`selector-header-link clock-display ${settings.clockSize} ${showDropdown ? 'active-clock' : ''}`}
            >
                {formatTime()}
            </a>
            
            {showDropdown && (
                <div 
                    ref={dropdownRef} 
                    className={`settings-dropdown ${dropdownAnimation}`}
                >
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