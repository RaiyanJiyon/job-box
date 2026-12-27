import useAuth from '../../../hooks/useAuth';
import SuccessToaster from '../Toaster/SuccessToaster';
import ErrorToaster from '../Toaster/ErrorToaster';
import { useNavigate } from 'react-router-dom';
import { UserRound } from 'lucide-react';

const WelcomeAuth = ({ welcomeMessage, title, description }) => {
    const { signInDemoUser } = useAuth();
    const navigate = useNavigate();

    const handleDemoSignIn = async () => {
        try {
            await signInDemoUser();
            SuccessToaster("Signed in with the local demo account.");
            navigate('/');
        } catch (error) {
            ErrorToaster(error.message);
        }
    };


    return (
        <div className='text-center'>
            <h3 className='text-blue-500 font-medium text-sm mb-3'>{welcomeMessage}</h3>
            <h1 className='text-4xl font-bold mb-3'>{title}</h1>
            <p className='text-sm text-gray-500 font-medium'>{description}</p>

            <button onClick={handleDemoSignIn} className="flex items-center justify-center gap-2 border border-blue-100 px-4 py-3 rounded-lg cursor-pointer mt-8 w-full">
                <UserRound className="w-5 h-5 text-blue-600" aria-hidden="true" />
                <span className="text-sm font-medium hover:text-blue-600">Continue as demo job seeker</span>
            </button>

            <div className="flex items-center my-4">
                <div className="flex-grow h-px bg-gray-300"></div>
                <span className="mx-4 text-gray-700">Or continue with</span>
                <div className="flex-grow h-px bg-gray-300"></div>
            </div>
        </div>
    );
};

export default WelcomeAuth;