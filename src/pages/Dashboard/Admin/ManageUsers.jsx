import { useEffect, useState } from 'react';
import Swal from 'sweetalert2';
import { Helmet } from 'react-helmet-async';
import Loader from '../../../components/common/Loader/Loader';
import { deleteUser, getUsers } from '../../../services/mockData';

const ManageUsers = () => {
    const [users, setUsers] = useState([]);
    const [searchTerm, setSearchTerm] = useState(''); // State for search term
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                setLoading(true)
                setUsers(await getUsers(searchTerm));
            } catch (error) {
                console.error(error.message);
            } finally {
                setLoading(false);
            }
        };
        fetchUsers();
    }, [searchTerm]);

    const handleUserDelete = id => {
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then(async (result) => {
            if (result.isConfirmed) {
                try {
                    const deleted = await deleteUser(id);
                    if (deleted) {
                        setUsers(currentUsers => currentUsers.filter(user => user._id !== id));
                        Swal.fire({
                            title: "Deleted!",
                            text: "User has been deleted.",
                            icon: "success"
                        });
                    }
                } catch (error) {
                    Swal.fire({
                        title: "Error!",
                        text: error.message,
                        icon: "error"
                    });
                }
            }
        });
    };

    if (loading) {
        return <Loader />
    }

    return (
        <div>
            <Helmet>
                <title>Manage Users | Job Box</title>
            </Helmet>
            <div className="relative rounded-lg bg-white p-4 shadow-lg">
                <div className='mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
                <h1 className="text-2xl font-bold text-gray-800">User Management</h1>
                    <div className="relative">
                        <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                            <svg className="w-4 h-4 text-gray-500" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
                                <path
                                    stroke="currentColor"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"
                                />
                            </svg>
                        </div>
                        <input
                            type="text"
                            id="table-search-users"
                            className="block w-full rounded-lg border border-gray-300 bg-gray-50 p-2 ps-10 text-sm text-gray-900 focus:ring-blue-500 focus:border-blue-500 sm:w-80"
                            placeholder="Search for users"
                            value={searchTerm} // Bind input value to state
                            onChange={(e) => setSearchTerm(e.target.value)} // Update state on input change
                        />
                    </div>
                </div>
                <div className="space-y-3 md:hidden">
                    {users.length > 0 ? users.map((user) => (
                        <article key={user._id} className="rounded-lg border border-gray-200 p-4">
                            <div className="flex min-w-0 items-center gap-3">
                                <img className="h-10 w-10 shrink-0 rounded-full" src={user.photoURL} alt="" />
                                <div className="min-w-0">
                                    <h2 className="break-words font-semibold text-gray-900">{user.name}</h2>
                                    <p className="break-all text-sm text-gray-600">{user.email}</p>
                                </div>
                            </div>
                            <dl className="mt-3 grid grid-cols-1 gap-2 text-sm">
                                <div>
                                    <dt className="font-medium text-gray-500">Username</dt>
                                    <dd className="break-words text-gray-800">{user.username || 'Not provided'}</dd>
                                </div>
                                <div>
                                    <dt className="font-medium text-gray-500">Role</dt>
                                    <dd className="capitalize text-gray-800">{user.role}</dd>
                                </div>
                            </dl>
                            <div className="mt-4 flex gap-3">
                                <button type="button" className="min-h-11 flex-1 rounded-md border border-blue-700 px-3 py-2 font-medium text-blue-700 hover:bg-blue-50">Edit</button>
                                <button
                                    type="button"
                                    onClick={() => handleUserDelete(user._id)}
                                    className="min-h-11 flex-1 rounded-md border border-red-600 px-3 py-2 font-medium text-red-700 hover:bg-red-50"
                                >
                                    Delete
                                </button>
                            </div>
                        </article>
                    )) : (
                        <p className="rounded-lg border border-gray-200 p-4 text-center text-gray-600">No users found.</p>
                    )}
                </div>
                <div className="hidden overflow-x-auto md:block">
                <table className="w-full text-sm text-left text-gray-500">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-100">
                        <tr>
                            <th scope="col" className="px-6 py-3">Name</th>
                            <th scope="col" className="px-6 py-3">Username</th>
                            <th scope="col" className="px-6 py-3">Role</th>
                            <th scope="col" className="px-6 py-3 text-center">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            users.length > 0 ? (
                                users.map(user => (
                                    <tr key={user._id} className="bg-white border-b border-gray-200 hover:bg-gray-50">
                                        <th scope="row" className="flex items-center px-6 py-4 text-gray-900 whitespace-nowrap">
                                            <img className="w-10 h-10 rounded-full" src={`${user.photoURL}`} alt="User" />
                                            <div className="ps-3">
                                                <div className="text-base font-semibold">{user.name}</div>
                                                <div className="font-normal text-gray-500">{user.email}</div>
                                            </div>
                                        </th>
                                        <td className="px-6 py-4">{user.username}</td>
                                        <td className="px-6 py-4 capitalize">{user.role}</td>
                                        <td className="px-6 py-4 text-center">
                                            <div className="flex justify-center space-x-4">
                                                <button className="text-blue-600 hover:underline">Edit</button>
                                                <button onClick={() => handleUserDelete(user._id)} className="text-red-600 hover:underline">Delete</button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="4" className="px-6 py-4 text-center">
                                        No users found.
                                    </td>
                                </tr>
                            )
                        }
                    </tbody>
                </table>
                </div>
            </div>
        </div>
    );
};

export default ManageUsers;