import './Header.css';

function Header() {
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
                        <h4 className='username'>Puan Siti Ahmad</h4>
                        <p className='user-role'>Guru</p>
                    </div>
                </div>
            </div>
           
        </>
    );
}

export default Header;