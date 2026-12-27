import { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import Swal from "sweetalert2";
import useAppliedJobs from "../../../hooks/useAppliedJobs";
import { deleteApplication } from "../../../services/mockData";

const AppliedJobs = () => {
    const appliedJobs = useAppliedJobs();
    const [jobs, setJobs] = useState(appliedJobs); // Local state to manage jobs

    useEffect(() => {
        setJobs(appliedJobs); // Sync local state with fetched data
    }, [appliedJobs]);

    const handleDeleteAppliedJob = async (id) => {
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, cancel it!"
        }).then(async (result) => {
            if (result.isConfirmed) {
                try {
                    const deleted = await deleteApplication(id);
                    if (deleted) {
                        setJobs((prevJobs) => prevJobs.filter((job) => job._id !== id));
                        Swal.fire({
                            title: "Deleted!",
                            text: "Applied job has been canceled.",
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

    return (
        <div>
            <Helmet>
                <title>Applied Jobs | Job Box</title>
            </Helmet>

            <div className="relative rounded-lg bg-white p-4 shadow-lg">
                <h1 className="mb-6 text-2xl font-bold text-gray-800">Applied Jobs</h1>
                <div className="space-y-3 md:hidden">
                    {jobs.length > 0 ? jobs.map((job) => (
                        <article key={job._id} className="rounded-lg border border-gray-200 p-4">
                            <h2 className="break-words font-semibold text-gray-900">{job.jobPosition}</h2>
                            <p className="mt-1 break-words text-sm text-gray-600">{job.jobCompany}</p>
                            <dl className="mt-3">
                                <dt className="text-xs font-medium uppercase text-gray-500">Phone</dt>
                                <dd className="break-words text-sm text-gray-700">{job.phone || 'Not provided'}</dd>
                            </dl>
                            <button
                                onClick={() => handleDeleteAppliedJob(job._id)}
                                className="mt-4 min-h-11 w-full rounded-md border border-red-600 px-4 py-2 font-medium text-red-700 hover:bg-red-50"
                            >
                                Cancel Application
                            </button>
                        </article>
                    )) : (
                        <p className="rounded-lg border border-gray-200 p-4 text-center text-gray-600">No applied jobs found.</p>
                    )}
                </div>
                <div className="hidden overflow-x-auto md:block">
                <table className="w-full text-sm text-left text-gray-500">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-100">
                        <tr>
                            <th scope="col" className="px-6 py-3">Company Name</th>
                            <th scope="col" className="px-6 py-3">Company Position</th>
                            <th scope="col" className="px-6 py-3">Phone</th>
                            <th scope="col" className="px-6 py-3 text-center">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {jobs.length > 0 ? (
                            jobs.map((job) => (
                                <tr key={job._id} className="bg-white border-b border-gray-200 hover:bg-gray-50">
                                    <td className="px-6 py-4">{job.jobCompany}</td>
                                    <td className="px-6 py-4">{job.jobPosition}</td>
                                    <td className="px-6 py-4">{job.phone}</td>
                                    <td className="px-6 py-4 text-center">
                                        <button
                                            onClick={() => handleDeleteAppliedJob(job._id)}
                                            className="text-red-600 hover:underline"
                                        >
                                            Cancel Application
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

export default AppliedJobs;