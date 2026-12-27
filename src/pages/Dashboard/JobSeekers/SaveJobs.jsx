import { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import Swal from "sweetalert2";
import useSavedJobs from "../../../hooks/useSavedJobs";
import Loader from "../../../components/common/Loader/Loader";
import { deleteSavedJob } from "../../../services/mockData";

const SaveJobs = () => {
    const savedJobs = useSavedJobs(); // Fetch saved jobs using the custom hook
    const [jobs, setJobs] = useState([]); // Local state to manage jobs
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (savedJobs) {
            setJobs(savedJobs); // Sync local state with fetched data
            setLoading(false); // Set loading to false once data is fetched
        }
    }, [savedJobs]);

    const handleDeleteSavedJob = async (savedJobId) => {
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
                    setLoading(true);
                    const deleted = await deleteSavedJob(savedJobId);
                    if (deleted) {
                        setJobs((prevJobs) => prevJobs.filter((job) => job._id !== savedJobId));
                        Swal.fire({
                            title: "Deleted!",
                            text: "Saved job has been deleted.",
                            icon: "success"
                        });
                    }
                } catch (error) {
                    Swal.fire({
                        title: "Error!",
                        text: error.message,
                        icon: "error"
                    });
                } finally {
                    setLoading(false);
                }
            }
        });
    };

    if (loading) {
        return <Loader />;
    }

    return (
        <div>
            <Helmet>
                <title>Save Jobs | Job Box</title>
            </Helmet>

            <div className="relative rounded-lg bg-white p-4 shadow-lg">
                <h1 className="text-2xl font-bold mb-6 text-gray-800">Saved Jobs</h1>
                <div className="space-y-3 md:hidden">
                    {jobs.length > 0 ? jobs.map((job) => (
                        <article key={job._id} className="rounded-lg border border-gray-200 p-4">
                            <h2 className="break-words font-semibold text-gray-900">{job.jobPosition}</h2>
                            <p className="mt-1 break-words text-sm text-gray-600">{job.jobCompany}</p>
                            <dl className="mt-3">
                                <dt className="text-xs font-medium uppercase text-gray-500">Location</dt>
                                <dd className="break-words text-sm text-gray-700">{job.jobLocation}</dd>
                            </dl>
                            <button
                                onClick={() => handleDeleteSavedJob(job._id)}
                                className="mt-4 min-h-11 w-full rounded-md border border-red-600 px-4 py-2 font-medium text-red-700 hover:bg-red-50"
                            >
                                Delete saved job
                            </button>
                        </article>
                    )) : (
                        <p className="rounded-lg border border-gray-200 p-4 text-center text-gray-600">No saved jobs found.</p>
                    )}
                </div>
                <div className="hidden overflow-x-auto md:block">
                <table className="w-full text-sm text-left text-gray-500">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-100">
                        <tr>
                            <th scope="col" className="px-6 py-3">Job Title</th>
                            <th scope="col" className="px-6 py-3">Company</th>
                            <th scope="col" className="px-6 py-3">Location</th>
                            <th scope="col" className="px-6 py-3 text-center">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {jobs.length > 0 ? (
                            jobs.map((job) => (
                                <tr key={job._id} className="bg-white border-b border-gray-200 hover:bg-gray-50">
                                    <td className="px-6 py-4">{job.jobPosition}</td>
                                    <td className="px-6 py-4">{job.jobCompany}</td>
                                    <td className="px-6 py-4">{job.jobLocation}</td>
                                    <td className="px-6 py-4 text-center">
                                        <button
                                            onClick={() => handleDeleteSavedJob(job._id)}
                                            className="text-red-600 hover:underline"
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="4" className="px-6 py-4 text-center">
                                    No saved jobs found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
                </div>
            </div>
        </div>
    );
};

export default SaveJobs;
