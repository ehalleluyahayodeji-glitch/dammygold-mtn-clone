import panLogo from '../../assets/images/imgi_68_imgi_26_MTN-Pan-African-Banner-Desktop.png'
import './Pan.css'

const Pan = () => {
    return (
        <>
            <section className="page-6">
                <div className="page-6-con">
                    <img src={panLogo} alt="" />
                    <div className="pan">
                    <h1>MTN Pan-African Media Innovation Programme (MIP)</h1>
                    <p>A Capacity Building Programme</p>
                    <button>READ MORE</button>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Pan