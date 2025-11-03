import { Outlet } from 'react-router-dom';
import Header from '../Components/Header/Header';
import SideBar from '../Components/Sidebar/Sidebar';
import './layout.css';

export function MainLayout() {
    return(
    <>
        <div className="layout-container">
            <div className='header'><Header/></div>
            <div className='sidebar'><SideBar/></div>
            <div className='content'>
                <Outlet/>
            </div>
        </div>
    </>
    );
}
