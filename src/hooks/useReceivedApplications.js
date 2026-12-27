import { useEffect, useState } from "react";
import useAuth from "./useAuth";
import { getApplicationsForRecruiter } from "../services/mockData";

const useReceivedApplications = () => {
    const { user } = useAuth();
    const [candidates, setCandidates] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCandidates = async () => {
            if (!user?.email) {
                console.warn('User email is undefined');
                setLoading(false);
                return;
            }
            try {
                setCandidates(await getApplicationsForRecruiter(user.email));
            } catch (error) {
                console.error("Error fetching candidates:", error.message);
            } finally {
                setLoading(false);
            }
        };

        if (user?.email) {
            fetchCandidates();
        } else {
            setCandidates([]);
            setLoading(false);
        }
    }, [user?.email]);

    return { candidates, loading };
};

export default useReceivedApplications;
