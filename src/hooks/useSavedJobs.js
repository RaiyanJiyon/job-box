import { useEffect, useState } from "react";
import useCurrentUser from "../hooks/useCurrentUser";
import { getSavedJobs } from "../services/mockData";

const useSavedJobs = () => {
    const [savedJobs, setSavedJobs] = useState([]);
    const {currentUser} = useCurrentUser();

    useEffect(() => {
        const fetchSavedJobs = async () => {
            if (currentUser?._id) {
                try {
                    setSavedJobs(await getSavedJobs(currentUser._id));
                } catch (error) {
                    console.error("Error fetching saved jobs:", error.message);
                }
            } else {
                setSavedJobs([]);
            }
        };

        fetchSavedJobs();
    }, [currentUser?._id]);

    return savedJobs;
};

export default useSavedJobs;