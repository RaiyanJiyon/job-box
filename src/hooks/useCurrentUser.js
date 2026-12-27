import { useEffect, useState } from "react";
import useAuth from "./useAuth";
import { getUserByEmail } from "../services/mockData";

const useCurrentUser = () => {
    const [currentUser, setCurrentUser] = useState(null);
    const [loading, setLoading] = useState(true); // Add loading state
    const { user } = useAuth(); // Get authenticated user

    useEffect(() => {
        const fetchCurrentUser = async () => {
            if (user?.email) {
                setCurrentUser(null);
                try {
                    setLoading(true); // Set loading to true before fetching
                    setCurrentUser(await getUserByEmail(user.email));
                } catch (error) {
                    console.error("Error fetching current user:", error.message);
                    setCurrentUser(null);
                } finally {
                    setLoading(false); // Stop loading when request completes
                }
            } else {
                setCurrentUser(null);
                setLoading(false);
            }
        };

        fetchCurrentUser();
    }, [user?.email, user?.displayName, user?.photoURL]);

    return { currentUser, loading }; // Return both user data and loading state
};

export default useCurrentUser;
