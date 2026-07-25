import { useState } from 'react'
import logo from '../../assets/images/imgi_3_mtn-logo.svg'
import './Navbar.css'

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
    <>
        <nav>
            <div className='navbar'>
                <img src={logo} alt="mtn-logo" />
                <div className={`head ${isOpen ? 'active' : ''}`}>
                    <a href="#" onClick={() => setIsOpen(false)}>About Us</a>
                    <a href="#" onClick={() => setIsOpen(false)}>Sustainability</a>
                    <a href="#" onClick={() => setIsOpen(false)}>Investors</a>
                    <a href="#" onClick={() => setIsOpen(false)}>News</a>
                    <a href="#" onClick={() => setIsOpen(false)}>People & Culture</a>
                    <a href="#" onClick={() => setIsOpen(false)}>Legal</a>
                </div>
                <div className="details">
                    <i className="fa-solid fa-magnifying-glass"></i>
                    <i className="fa-solid fa-globe"></i>
                    <i className="fa-solid fa-chevron-down"></i>
                </div>
                <div className="hamburger" onClick={() => setIsOpen(!isOpen)}>
                    <i className={isOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars"}></i>
                </div>
            </div>
        </nav>
    </>
)
}

export default Navbar