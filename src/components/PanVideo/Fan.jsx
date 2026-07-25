import './Fan.css'

const Fan = () => {
    return (
        <>
            <section className="video">
                <iframe width="1337" height="752" src="https://www.youtube.com/embed/c-fnyiKjU7o" title="MTN Group 2025 Suite of Reports | CEO Message on Performance, Impact and Africa’s Progress" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
            </section>
            <section className='page-8'>
                <div className="stat-cover">
                    <h1>Investors</h1>
                    <div className="dashboard-container">
                        <div className="card share-card">
                            <div className="card-context">
                                <div className="chart-section">
                                    <h2 className="chart-title">Share performance</h2>
                                    <div className="chart-wrapper">
                                        <div className="chart-body">
                                            <div className="y-axis">
                                                <span>25k</span>
                                                <span>0k</span>
                                            </div>
                                            <div className="chart-area">
                                                <svg viewBox="0 0 400 90" className="chart-svg">
                                                    <defs>
                                                        <linearGradient id="yellowGradient" x1="0" y1="0" x2="0" y2="1">
                                                            <stop offset="0%" stopColor="#ffcc00" stopOpacity="1" />
                                                            <stop offset="100%" stopColor="#e6b800" stopOpacity="0.8" />
                                                        </linearGradient>
                                                    </defs>
                                                    <path fill="url(#yellowGradient)" d="M 0,60 
                                                        Q 30,50 60,45 
                                                        Q 90,40 120,30 
                                                        Q 150,25 180,40 
                                                        Q 210,50 240,55 
                                                        Q 270,45 300,30 
                                                        Q 330,45 360,40 
                                                        Q 380,30 400,35 
                                                        L 400,90 L 0,90 Z" />
                                                </svg>
                                                <div className="x-axis">
                                                    <span>2010</span>
                                                    <span>2012</span>
                                                    <span>2014</span>
                                                    <span>2016</span>
                                                    <span>2018</span>
                                                    <span>2020</span>
                                                    <span>2022</span>
                                                    <span>2024</span>
                                                    <span>2026</span>
                                                </div>
                                                <div className="sub-chart">
                                                    <svg viewBox="0 0 400 45" className="chart-svg">
                                                        <path fill="#e6b800" d="M 0,25 
                                                            Q 30,22 60,18 
                                                            Q 90,15 120,8 
                                                            Q 150,15 180,22 
                                                            Q 210,25 240,28 
                                                            Q 270,20 300,12 
                                                            Q 330,22 360,20 
                                                            Q 380,18 400,22 
                                                            L 400,45 L 0,45 Z" />
                                                    </svg>
                                                    <div className="sub-x-axis">
                                                        <span>2010</span>
                                                        <span>2015</span>
                                                        <span>2020</span>
                                                        <span>2025</span>
                                                    </div>
                                                    <div className="chart-handle handle-left"></div>
                                                    <div className="chart-handle handle-right"></div>
                                                </div>
                                                <div className="chart-scrollbar">
                                                    <button className="scroll-btn left">◄</button>
                                                    <div className="scroll-track"><div className="scroll-thumb">|||</div></div>
                                                    <button className="scroll-btn right">►</button>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="side-controls">
                                            <span className="arrow-up">▲</span>
                                            <span className="arrow-down">▼</span>
                                        </div>
                                    </div>
                                    <div className="stock-info-bar">
                                        <div className="stock-values">
                                            <span className="currency">ZAR 0</span>
                                            <span className="change-down">▼ -19792 C <small>-100%</small></span>
                                        </div>
                                        <div className="stock-date">Wed Feb 25, 2026 08:29</div>
                                    </div>
                                </div>
                                <div className="card-footer">
                                    <button className="btn-outline">VIEW ALL INVESTORS</button>
                                </div>
                            </div>
                        </div>
                        <div className="card events-card">
                            <span className="category-tag">INVESTORS</span>
                            <h2 className="events-title">Upcoming events</h2>
                            <div className="event-item">
                                <div className="date-badge">
                                    <span className="month">AUG</span>
                                    <span className="day">24</span>
                                </div>
                                <div className="event-details">
                                    <h3 className="event-name">MTN Interim Results Presentation</h3>
                                    <p className="event-date">24 AUGUST, 2026</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Fan