import { useNavigate } from 'react-router-dom';
import './Sidebar.css';

function SideBar() {
    const navigate = useNavigate();

    return(
        <>
            <div className="sidebar-container">
                <div className='option'>
                    <button onClick={() => navigate('about')}>Halaman Utama</button>
                </div>
                <div className='option'>
                    <button onClick={() => navigate('about')}>Kedatangan</button>
                </div>
                <div className='option'>
                    <button onClick={() => navigate('about')}>eRPH</button>
                </div>
                <div className='option'>
                    <button onClick={() => navigate('about')}>Kuiz & Kad Imbas</button>
                </div>
                <div className='option'>
                    <button onClick={() => navigate('about')}>Cerapan</button>
                </div>
                <div className='option'>
                    <button onClick={() => navigate('about')}>Profil</button>
                </div>
            </div>
        </>
    );
}

export default SideBar;