import { Outlet } from 'react-router-dom';
import { Suspense } from 'react';
import Navbar from '../components/navbar/Navbar';
import Footer from '../components/footer/Footer';
import Loader from '../components/common/Loader/Loader';

const MainLayout = () => {
    return (
        <div>
            <div className='sticky top-0 z-10 bg-white'>
            <Navbar />
            </div>
            <Suspense fallback={<Loader />}>
                <Outlet />
            </Suspense>
            <Footer />
        </div>
    );
};

export default MainLayout;