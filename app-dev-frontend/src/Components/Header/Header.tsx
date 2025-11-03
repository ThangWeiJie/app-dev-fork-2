import './Header.css';
import { useAuth } from '../AuthContext';

function Header() {
    const { user } = useAuth();
    return(
        <>
            <div className="header-container">
                <div className='header-element'>
                    <div className='icon'>
                        📚
                    </div>
                    <div className='title'>
                        <h4 className='title-one'>Sistem Guru</h4>
                        <p className='title-two'>Sekolah Kebangsaan</p>
                    </div>
                </div>
                <div className='header-element'>
                    <div className='title'>
                        <h4 className='username'>{user?.name}</h4>
                        <p className='user-role'>{user?.role}</p>
                    </div>
                </div>
            </div>
           
        </>
    );
}

export default Header;