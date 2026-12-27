import { useState, useEffect } from 'react';
import { getJobs } from '../services/mockData';


const useFetchJobs = () => {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    useEffect(() => {
        const fetchJobs = async () => {
            try {
                setJobs(await getJobs());
            } catch (error) {
                console.error('Error fetching jobs:', error);
                setError(error);
            } finally {
                setLoading(false);
            }
        };
        fetchJobs();
    }, []);

    return { jobs, setJobs, loading, error };
};

export default useFetchJobs;
