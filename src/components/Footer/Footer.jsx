import './Footer.css'
import logoFooter from '../../assets/images/footerlogo.svg'

const Footer = () => {
    return (
        <>
        <section className="footer">
                <img src={logoFooter} alt="" />
            <div className="footer-head">
                <div className="footer-details">
                    <h4>About</h4>
                    <li><a href="#">Overview</a></li>
                    <li><a href="#">Growth platforms</a></li>
                    <li><a href="#">Governance Structure</a></li>
                    <li><a href="#">Board of directors</a></li>
                    <li><a href="#">Executive commitee</a></li>
                    <li><a href="#">Our Journey</a></li>
                    <li><a href="#">Supply chain</a></li>
                    <li><a href="#">Contact Us</a></li>
                </div>
                <div className="footer-details">
                    <h4>Sustainability</h4>
                    <li><a href="#">Overview</a></li>
                    <li><a href="#">Doing for planet</a></li>
                    <li><a href="#">Doing for people</a></li>
                    <li><a href="#">Doing it right</a></li>
                    <li><a href="#">Doing for growth</a></li>
                    <li><a href="#">Reports</a></li>
                    <li><a href="#">Positions and certifications</a></li>
                    <li><a href="#">B-BBEE Certificate</a></li>
                </div>
                <div className="footer-details">
                    <h4>Investors</h4>
                    <li><a href="#">Overview</a></li>
                    <li><a href="#">Financial results</a></li>
                    <li><a href="#">Annual reports</a></li>
                    <li><a href="#">Shareholders</a></li>
                    <li><a href="#">SENS</a></li>
                    <li><a href="#">OpCo investors</a></li>
                    <li><a href="#">Capital Markets Day</a></li>
                    <li><a href="#">Zakhele Futhi</a></li>
                </div>
                <div className="footer-details">
                    <h4>Newsroom</h4>
                    <li><a href="#">Overview</a></li>
                    <li><a href="#">Media releases</a></li>
                    <li><a href="#">Spotlight stories</a></li>
                    <li><a href="#">Y'ello Chair Vodcast</a></li>
                </div>
                <div className="footer-details">
                    <h4>People & Culture</h4>
                    <li><a href="#">Overview</a></li>
                    <li><a href="#">We Live Inspired</a></li>
                    <li><a href="#">We Live Y’ello</a></li>
                    <li><a href="#">Join our Y’ello Family</a></li>
                    <li><a href="#">Our inspiration</a></li>
                    <li><a href="#">MTN Group People Report</a></li>
                </div>
                <div className="footer-details">
                    <h4>Legal</h4>
                    <li><a href="#">Terms & Conditions</a></li>
                    <li><a href="#">Cookie Policy</a></li>
                    <li><a href="#">Privacy Notice</a></li>
                    <li><a href="#">PAIA</a></li>
                </div>
            </div>

            <hr />

            <div className="mtn-footer">
                <p>© 2026 MTN Group Management Services (Pty) Ltd, All rights reserved.</p>
                <div className="logo-mtn">
                    <a href="">FACEBOOK</a>
                    <a href="">INSTAGRAM</a>
                    <a href="">×</a>
                    <a href="">LINKEDIN</a>
                    <a href="">YOUTUBE</a>
                </div>
            </div>
        </section>
        
        </>
    )
}

export default Footer