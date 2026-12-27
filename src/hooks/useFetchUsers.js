import { useState, useEffect } from 'react';
import { getUsers } from '../services/mockData';

const useFetchUsers = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    useEffect(() => {
        const fetchUsers = async () => {
            try {
                setUsers(await getUsers());
            } catch (error) {
                console.error('Error fetching users:', error);
                setError(error);
            } finally {
                setLoading(false);
            }
        };
        fetchUsers();
    }, []);

    return { users, loading, error };
};

export default useFetchUsers;
