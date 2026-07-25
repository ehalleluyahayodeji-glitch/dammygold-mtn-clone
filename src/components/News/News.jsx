import NewSkill from '../../assets/images/imgi_62_Feature-Skills.png'
import GlobalSkill from '../../assets/images/imgi_63_6210_AI_for_Good_Commission_4_5.png'
import SoloSkill from '../../assets/images/imgi_64_Jerry-Thumbnail.png'
import './News.css'

const News = () => {
    return (
        <>
            <section className="news-section">
                <h2 className="section-title">Latest news</h2>
                <div className="tabs">
                    <button className="tab-btn active">All</button>
                    <button className="tab-btn">Media releases</button>
                    <button className="tab-btn">Spotlight stories</button>
                </div>
                <div className="news-grid">
                    <article className="news-card featured-card">
                        <div className="card-image bg-yellow">
                            <img src={NewSkill} alt="Woman holding tablet"/>
                        </div>
                        <div className="card-content overlay-card">
                            <div className="card-meta">
                                <span className="category">SPOTLIGHT STORIES</span>
                                <span className="date">15 July 2026</span>
                            </div>
                            <h3 className="card-title">Creating inclusive pathways to Africa's digital economy</h3>
                            <p className="card-excerpt">Africa's digital future will be shaped by the young people...</p>
                            <a href="#" className="read-more">READ MORE <i className="fa-solid fa-chevron-right"></i></a>
                        </div>
                    </article>
                    <div className="side-cards">
                        <article className="news-card side-card">
                            <div className="card-image">
                                <img src={GlobalSkill} alt="AI for Good Global Commission"/>
                            </div>
                            <div className="card-content floating-card">
                                <div className="card-meta">
                                    <span className="category">MEDIA RELEASES</span>
                                    <span className="date">06 July 2026</span>
                                </div>
                                <h3 className="card-title">MTN Group CEO Ralph Mupita appointed to new AI for Good Global Commission</h3>
                                <p className="card-excerpt">MTN Group President and CEO Ralph Mupita has been named...</p>
                                <a href="#" className="read-more">READ MORE <i className="fa-solid fa-chevron-right"></i></a>
                            </div>
                        </article>
                        <article className="news-card side-card">
                            <div className="card-image bg-yellow">
                                <img src={SoloSkill} alt="Jerry Soko"/>
                            </div>
                            <div className="card-content floating-card">
                                <div className="card-meta">
                                    <span className="category">MEDIA RELEASES</span>
                                    <span className="date">30 June 2026</span>
                                </div>
                                <h3 className="card-title">MTN strengthens leadership bench with Jerry Soko appointment as CEO of MTN Eswatini</h3>
                                <p className="card-excerpt">MTN Group is pleased to announce the appointment of Jerry...</p>
                                <a href="#" className="read-more">READ MORE <i className="fa-solid fa-chevron-right"></i></a>
                            </div>
                        </article>
                    </div>
                </div>
                <div className="footer-cta">
                    <a href="#" className="btn-dark">VIEW ALL NEWS</a>
                </div>
            </section>
        </>

    )
}

export default News

