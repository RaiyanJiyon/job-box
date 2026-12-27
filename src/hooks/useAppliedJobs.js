import { useEffect, useState } from "react";
import useCurrentUser from "../hooks/useCurrentUser";
import { getApplicationsForUser } from "../services/mockData";

const useAppliedJobs = () => {
    const [appliedJobs, setAppliedJobs] = useState([]);
    const {currentUser} = useCurrentUser();

    useEffect(() => {
        const fetchAppliedJobs = async () => {
            if (currentUser?._id) {
                try {
                    setAppliedJobs(await getApplicationsForUser(currentUser._id));
                } catch (error) {
                    console.error("Error fetching saved jobs:", error.message);
                }
            } else {
                setAppliedJobs([]);
            }
        };

        fetchAppliedJobs();
    }, [currentUser?._id]);

    return appliedJobs;
};

export default useAppliedJobs;