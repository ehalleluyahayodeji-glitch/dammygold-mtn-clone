import podcast from '../../assets/images/imgi_65_xaA-1.png'
import podcast2 from '../../assets/images/imgi_66_Feature-Ralph.png'
import podcast3 from '../../assets/images/imgi_67_Artboard-2.png'
import podcastYoutube from '../../assets/images/imgi_34_play.svg'
import './Podcast.css'

const Podcast = () => {
    return (
        <>
            <section className="page-5">
                <div className="page-5-con">
                    <div className="chair">
                        <h1>The Y'ello Chair Vodcast</h1>
                        <button>VIEW ALL PODCASTS</button>
                    </div>
                    <div className="podcast-cover">
                    <div className="podcast-1">
                        <img src={podcast} alt="" />
                        <img src={podcastYoutube} alt="" className='path' />
                        <div className="card-content floating-card card-play" >
                            <div className="card-meta">
                                <span className="category">VODCAST</span>
                                <span className="date">05 May 2026</span>
                            </div>
                            <h3 className="card-title">The Y’ello Chair | Episode 7: Phuthuma Nhleko on Rebuilding Africa’s confidence</h3>
                            <p className="card-excerpt">In this episode of The Y’ello Chair, hosted by Cathy...</p>
                            <a href="#" className="read-more">READ MORE <i className="fa-solid fa-chevron-right"></i></a>
                        </div>
                    </div>
                    <div className="podcast-1">
                        <img src={podcast2} alt="" />
                        <img src={podcastYoutube} alt="" className='path' />
                        <div className="card-content floating-card card-play" >
                            <div className="card-meta">
                                <span className="category">VODCAST</span>
                                <span className="date">21 March 2026</span>
                            </div>
                            <h3 className="card-title">The Y’ello Chair Episode 6 | Ralph Mupita on Vision, Growth & Opportunity</h3>
                            <p className="card-excerpt">In Episode 6, Mudiwa Gavaza sits down with MTN Group...</p>
                            <a href="#" className="read-more">READ MORE <i className="fa-solid fa-chevron-right"></i></a>
                        </div>
                    </div>
                    <div className="podcast-1">
                        <img src={podcast3} alt="" />
                        <img src={podcastYoutube} alt="" className='path' />
                        <div className="card-content floating-card card-play" >
                            <div className="card-meta">
                                <span className="category">VODCAST</span>
                                <span className="date">12 March 2026</span>
                            </div>
                            <h3 className="card-title">The Y’ello Chair Episode 5 | Temba Bavuma on Leadership, Pressure and High-Performance Teams</h3>
                            <p className="card-excerpt">South Africa cricket captain Temba Bavuma joins The Y’ello...</p>
                            <a href="#" className="read-more">READ MORE <i className="fa-solid fa-chevron-right"></i></a>
                        </div>
                    </div>
                </div>
                </div>
            </section>
        </>
    )
}

export default Podcast