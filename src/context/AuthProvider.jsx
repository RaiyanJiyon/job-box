import { createContext, useEffect, useState } from 'react';
import { createUser, getUserByEmail, updateUser } from '../services/mockData';
import SuccessToaster from '../components/common/Toaster/SuccessToaster';

const sessionKey = 'jobbox-demo-session';
const AuthContext = createContext();

const toAuthUser = (profile) => ({
    uid: profile._id,
    email: profile.email,
    displayName: profile.name,
    photoURL: profile.photoURL,
});

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        try {
            const savedSession = localStorage.getItem(sessionKey);
            if (savedSession) {
                const sessionUser = JSON.parse(savedSession);
                if (sessionUser?.email && sessionUser?.uid) {
                    setUser(sessionUser);
                } else {
                    localStorage.removeItem(sessionKey);
                }
            }
        } catch (error) {
            console.error('Unable to restore the local demo session:', error);
            localStorage.removeItem(sessionKey);
        } finally {
            setLoading(false);
        }
    }, []);

    const startSession = (profile) => {
        const authUser = toAuthUser(profile);
        localStorage.setItem(sessionKey, JSON.stringify(authUser));
        setUser(authUser);
        return { user: authUser };
    };

    const signInUserWithEmail = async (email, password) => {
        const profile = await getUserByEmail(email);
        if (!profile || profile.demoPassword !== password) {
            throw new Error('Email or password is incorrect.');
        }
        return startSession(profile);
    };

    const signUpUserWithEmail = async (email, password, profile) => {
        const newUser = await createUser({
            ...profile,
            email,
            demoPassword: password,
        });
        return startSession(newUser);
    };

    const signInDemoUser = async () => {
        const profile = await getUserByEmail('alex@jobbox.demo');
        if (!profile) {
            throw new Error('The seeded demo account is unavailable. Reset the local demo data and try again.');
        }
        return startSession(profile);
    };

    const signOutUser = async () => {
        localStorage.removeItem(sessionKey);
        setUser(null);
    };

    const updateUserProfile = async ({ displayName, photoURL }) => {
        if (!user?.email) {
            throw new Error('Sign in before updating your profile.');
        }
        const profile = await updateUser(user.email, { name: displayName, photoURL });
        startSession(profile);
        SuccessToaster('Profile updated successfully!');
    };

    const passwordResetEmail = async (email) => {
        const profile = await getUserByEmail(email);
        if (!profile) {
            throw new Error('No local demo account was found for this email.');
        }
        return { demoOnly: true };
    };

    const authValue = {
        user,
        loading,
        signInDemoUser,
        signUpUserWithEmail,
        signInUserWithEmail,
        signOutUser,
        updateUserProfile,
        passwordResetEmail,
    };

    return (
        <AuthContext.Provider value={authValue}>
            {children}
        </AuthContext.Provider>
    );
};

export { AuthContext, AuthProvider };
