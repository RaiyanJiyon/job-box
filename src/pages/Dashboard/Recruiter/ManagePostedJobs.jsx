import { useEffect, useState } from "react";
import Loader from "../../../components/common/Loader/Loader";
import useAuth from "../../../hooks/useAuth";
import Swal from "sweetalert2";
import { deleteJob, getPostedJobs } from "../../../services/mockData";


const ManagePostedJobs = () => {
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
            setLoading(false);
            setManageJobs([]);
        }
    }, [user?.email]);

    const handleJobDelete = jobId => {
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
                    const deleted = await deleteJob(jobId);
                    if (deleted) {
                        // Remove the deleted job from the state
                        setManageJobs((prevJobs) => prevJobs.filter((job) => job._id !== jobId));
                        Swal.fire({
                            title: "Deleted!",
                            text: "Job deleted successfully!",
                            icon: "success"
                        });
                    }
                } catch (error) {
                    console.error("Error deleting job:", error);
                }
            }
        });
    };


    if (loading) {
        return <Loader />
    }

    return (
        <div>
            <div className="relative rounded-lg bg-white p-4 shadow-lg">
                <h1 className="text-2xl font-bold mb-6 text-gray-800">Manage Jobs</h1>
                <div className="space-y-3 md:hidden">
                    {manageJobs.length > 0 ? manageJobs.map((job) => (
                        <article key={job._id} className="rounded-lg border border-gray-200 p-4">
                            <div className="flex min-w-0 items-center gap-3">
                                <img className="h-10 w-10 shrink-0 object-contain" src={job.logo} alt="" />
                                <div className="min-w-0">
                                    <h2 className="break-words font-semibold text-gray-900">{job.position}</h2>
                                    <p className="break-words text-sm text-gray-600">{job.company}</p>
                                </div>
                            </div>
                            <dl className="mt-3 grid grid-cols-1 gap-2 text-sm">
                                <div><dt className="font-medium text-gray-500">Location</dt><dd className="break-words text-gray-800">{job.location}</dd></div>
                                <div><dt className="font-medium text-gray-500">Employment</dt><dd className="text-gray-800">{job.employmentType}</dd></div>
                                <div><dt className="font-medium text-gray-500">Work type</dt><dd className="text-gray-800">{job.workType}</dd></div>
                                <div><dt className="font-medium text-gray-500">Salary</dt><dd className="text-gray-800">${job.salary}</dd></div>
                                <div><dt className="font-medium text-gray-500">Posted</dt><dd className="text-gray-800">{new Date(job.postedTime).toLocaleDateString()}</dd></div>
                            </dl>
                            <button
                                type="button"
                                onClick={() => handleJobDelete(job._id)}
                                className="mt-4 min-h-11 w-full rounded-md border border-red-600 px-3 py-2 font-medium text-red-700 hover:bg-red-50"
                            >
                                Delete job
                            </button>
                        </article>
                    )) : (
                        <p className="rounded-lg border border-gray-200 p-4 text-center text-gray-600">No jobs found.</p>
                    )}
                </div>
                <div className="hidden overflow-x-auto md:block">
                <table className="w-full text-sm text-left text-gray-500">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-100">
                        <tr>
                            <th scope="col" className="px-6 py-3">Company</th>
                            <th scope="col" className="px-6 py-3">Position</th>
                            <th scope="col" className="px-6 py-3">Location</th>
                            <th scope="col" className="px-6 py-3">Employment Type</th>
                            <th scope="col" className="px-6 py-3">Work Type</th>
                            <th scope="col" className="px-6 py-3">Salary ($)</th>
                            <th scope="col" className="px-6 py-3">Posted</th>
                            <th scope="col" className="px-6 py-3 text-center">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {manageJobs.length > 0 ? (
                            manageJobs.map((job) => (
                                <tr key={job._id} className="bg-white border-b border-gray-200 hover:bg-gray-50">
                                    <td className="px-6 py-4 flex items-center space-x-3">
                                        <img className="w-8 h-8" src={job.logo} alt={job.company} />
                                        <span className="font-medium text-gray-900">{job.company}</span>
                                    </td>
                                    <td className="px-6 py-4">{job.position}</td>
                                    <td className="px-6 py-4">{job.location}</td>
                                    <td className="px-6 py-4">{job.employmentType}</td>
                                    <td className="px-6 py-4">{job.workType}</td>
                                    <td className="px-6 py-4">${job.salary}</td>
                                    <td className="px-6 py-4">{new Date(job.postedTime).toLocaleDateString()}</td>
                                    <td className="px-6 py-4 text-center">
                                        <div className="flex justify-center space-x-4">
                                            <button className="text-blue-600 hover:underline">Edit</button>
                                            <button onClick={() => handleJobDelete(job._id)} className="text-red-600 hover:underline">Delete</button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="8" className="px-6 py-4 text-center">
                                    No jobs found.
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

export default ManagePostedJobs;