
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaBars, FaTimes, FaChevronDown } from 'react-icons/fa';
import './Navbar.css';
import logo from '../../assets/logo.jpg';
import ServicesDropdown from '../servicesPage/ServicesDropdown';

function Navbar() {
    const [menuopen, setMenuOpen] = useState(false);
    const [servicesOpen, setServicesOpen] = useState(false);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (!event.target.closest('.nav-services')) {
                setServicesOpen(false);
            }
        };

        document.addEventListener('click', handleClickOutside);

        return () => {
            document.removeEventListener('click', handleClickOutside);
        };
    }, []);

    const closeMenus = () => {
        setMenuOpen(false);
        setServicesOpen(false);
    };

    return (
        <header className="navbar">

            {/* Company Logo */}
            <Link to="/" className="navbar-logo" onClick={closeMenus}>
                <img
                    src={logo}
                    alt="Spartanias Company Logo"
                    className="logo-image"
                />

                <span className="logo-text">
                    <span className="logo-name">SPARTANIAS</span>
                    <span className="logo-subtitle">
                        TECHNICAL ENGINEERING CO. LTD.
                    </span>
                </span>
            </Link>

            {/* Hamburger Button */}
            <button
                className="menu-toggle"
                onClick={() => setMenuOpen(!menuopen)}
                aria-label="Toggle navigation"
                aria-expanded={menuopen}
            >
                {menuopen ? <FaTimes /> : <FaBars />}
            </button>

            {/* Navigation */}
            <nav className={`nav-links ${menuopen ? 'active' : ''}`}>

                <Link to="/" onClick={closeMenus}>
                    Home
                </Link>

                <Link to="/about" onClick={closeMenus}>
                    About Us
                </Link>

                {/* Services Dropdown */}
                <div
                    className={`nav-services ${servicesOpen ? 'services-open' : ''}`}
                    onMouseEnter={() => setServicesOpen(true)}
                >
                    <Link
                        to="/services"
                        className="nav-services-link"
                        onClick={(event) => {
                            event.preventDefault();
                            setServicesOpen((previous) => !previous);
                        }}
                        aria-expanded={servicesOpen}
                    >
                        Services
                        <FaChevronDown
                            className={`nav-services-arrow ${servicesOpen ? 'arrow-open' : ''}`}
                        />
                    </Link>

                    {servicesOpen && <ServicesDropdown />}
                </div>

                {/* Projects - Gallery */}
              <Link to="/gallery" onClick={closeMenus}>
                    Project
                </Link>

                {/* FAQ */}
                <Link to="/faq" onClick={closeMenus}>
                    Faq
                </Link>

                <Link to="/contact" onClick={closeMenus}>
                    Contact
                </Link>

                <Link
                    to="/contact"
                    className="quote-button"
                    onClick={closeMenus}
                >
                    Payment
                </Link>

            </nav>
        </header>
    );
}

export default Navbar;
