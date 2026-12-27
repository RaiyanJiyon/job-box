import { useEffect, useState } from "react";
import useAuth from "./useAuth";
import { getPostedJobs } from "../services/mockData";

const usePostedJobs = () => {
    const [manageJobs, setManageJobs] = useState([]);
    const { user } = useAuth();
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchJobs = async () => {
            try {
                setLoading(true);
                setManageJobs(await getPostedJobs(user.email));
            } catch (error) {
                console.error("Error fetching jobs:", error);
            } finally {
                setLoading(false);
            }
        };

        if (user?.email) {
            fetchJobs();
        } else {
            setManageJobs([]);
            setLoading(false);
        }
    }, [user?.email]);

    return { manageJobs, loading };
};

export default usePostedJobs;
