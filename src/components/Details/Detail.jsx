import './Detail.css'
import detail from '../../assets/images/imgi_21_icon.svg'
import details from '../../assets/images/imgi_22_investment.svg'
import News from '../../assets/images/imgi_23_News.svg'
import sustainability from '../../assets/images/imgi_24_sustainability.svg'
import people from '../../assets/images/imgi_25_People-Culture.svg'
import MomoImage from '../../assets/images/imgi_56_Momo.jpeg'
import MomoLogo from '../../assets/images/imgi_26_Logo.svg'
import MTNDesign from '../../assets/images/imgi_57_MTN-Business.jpeg'
import Bayobab from '../../assets/images/imgi_58_Bayobab.jpeg'
import logoMTN from '../../assets/images/imgi_28_Logo-4.svg'
import BayobaLogo from '../../assets/images/imgi_29_logo-new.svg'
import ceoLogo from '../../assets/images/imgi_30_Ralph-M_GPCEO_10-March-6-etched-1.png'
import ceo from '../../assets/images/imgi_31_1.-FOUNDATION.png'
import stat from '../../assets/images/imgi_32_stats3.svg'
import stat1 from '../../assets/images/imgi_33_stats2.svg'



const Detail = () => {
    return (
        <>
            <div className="container">
                <div className="detail-1">
                    <img src={detail} alt="" />
                    <p>About</p>
                </div>
                <div className="detail-1">
                    <img src={details} alt="" />
                    <p>Investors</p>
                </div>
                <div className="detail-1">
                    <img src={News} alt="" />
                    <p>Newsroom</p>
                </div>
                <div className="detail-1">
                    <img src={sustainability} alt="" />
                    <p>Sustainability</p>
                </div>
                <div className="detail-1">
                    <img src={people} alt="" />
                    <p>People & Culture</p>
                </div>
            </div>

            <section className="page-2">
                <div className="platform-container">
                    <h1>Our growth platforms</h1>
                </div>
                <div className="platform-con">
                    <div className="platform-1">
                        <p>We want to be Africa's leading digital platform.</p>
                        <img src={MomoImage} alt="" />
                        <img src={MomoLogo} alt="" className='position-1' />
                        <i className="fa-solid fa-arrow-right"></i>
                    </div>
                    <div className="platform-1">
                        <p>Businesses operating in the modern context should always strive to improve productivity.</p>
                        <img src={MTNDesign} alt="" />
                        <img src={logoMTN} alt="" className='position-1' />
                        <i className="fa-solid fa-arrow-right"></i>
                    </div>
                    <div className="platform-1">
                        <p>Our next-generation services company connecting Africa with digital solutions.</p>
                        <img src={Bayobab} alt="" />
                        <img src={BayobaLogo} alt="" className='position-1' />
                        <i className="fa-solid fa-arrow-right"></i>
                    </div>
                </div>
            </section>

            <section className='page-3'>
                <div className="ceo-container">
                    <div className="ceo-1">
                        <div className="ceo-2">
                            <h1>Message from <span>our CEO</span> </h1>
                            <p>In 1994, MTN launched mobile connectivity in South Africa, marking the start of Africa’s digital transformation. We’re providing leading digital solutions for Africa’s progress, and offering Africans hope, dignity, and opportunity.</p>
                            <h5>Ralph Mupita</h5>
                            <h4>Chief Executive Officer</h4>
                            <button>VIEW LEADERSHIP</button>
                        </div>
                        <div className="ceo-image">
                            <img src={ceoLogo} alt="" />
                        </div>
                    </div>
                </div>
            </section>

            <section className="page-4">
                <div className="achievement-con">
                    <h1>Our Achievements <span>in numbers</span></h1>
                    <div className="cover">
                    <div className="achievement-1">
                        <img src={ceo} alt="" />
                        <h2>Ranked 1st, Africa's most valuable brand</h2>
                        <p>With operations in 19 markets</p>
                    </div>
                    <div className="achievement-1">
                        <img src={stat} alt="" />
                        <h2>312.7 million subscribers</h2>
                        <p>Active across our markets</p>
                    </div>
                    <div className="achievement-1">
                        <img src={stat1} alt="" />
                        <h2>Service revenue over R218 billion</h2>
                        <p>In 2025 alone</p>
                    </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Detail