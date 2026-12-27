import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import useAuth from '../../../hooks/useAuth';
import Swal from 'sweetalert2';
import Loader from '../../../components/common/Loader/Loader';
import { deleteApplication, getApplicationsForRecruiter } from '../../../services/mockData';

const getSafeResumeUrl = (value) => {
    try {
        const url = new URL(value);
        return url.protocol === 'https:' ? url.href : null;
    } catch {
        return null;
    }
};

const ManageCandidates = () => {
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
                console.error(error.message);
            } finally {
                setLoading(false);
            }
        };
        fetchCandidates();
    }, [user?.email]);

    if (loading) {
        return <Loader />;
    }

    const handleCandidateCancel = (id) => {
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
                        setCandidates(currentCandidates => currentCandidates.filter(candidate => candidate._id !== id));
                        Swal.fire({
                            title: "Canceled!",
                            text: "Candidate application has been canceled.",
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
                <title>Manage Candidates | Job Box</title>
            </Helmet>
            <div className="relative rounded-lg bg-white p-4 shadow-lg">
                <h1 className="text-2xl font-bold mb-6 text-gray-800">Manage Candidates</h1>
                <div className="space-y-3 md:hidden">
                    {candidates.length > 0 ? candidates.map((candidate) => {
                        const resumeUrl = getSafeResumeUrl(candidate.resume);
                        return (
                            <article key={candidate._id} className="rounded-lg border border-gray-200 p-4">
                                <h2 className="break-words font-semibold text-gray-900">{candidate.fullName}</h2>
                                <a href={`mailto:${candidate.email}`} className="mt-1 block break-all text-sm text-blue-700 underline">
                                    {candidate.email}
                                </a>
                                <dl className="mt-3 space-y-2 text-sm">
                                    <div>
                                        <dt className="font-medium text-gray-500">Phone</dt>
                                        <dd className="break-words text-gray-800">{candidate.phone}</dd>
                                    </div>
                                    <div>
                                        <dt className="font-medium text-gray-500">Applied for</dt>
                                        <dd className="break-words text-gray-800">{candidate.jobPosition} at {candidate.jobCompany}</dd>
                                    </div>
                                    <div>
                                        <dt className="font-medium text-gray-500">Applied at</dt>
                                        <dd className="text-gray-800">{new Date(candidate.appliedAt).toLocaleDateString()}</dd>
                                    </div>
                                </dl>
                                <div className="mt-4 flex flex-col gap-2">
                                    {resumeUrl && (
                                        <a
                                            href={resumeUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex min-h-11 items-center justify-center rounded-md border border-blue-700 px-4 py-2 text-center font-medium text-blue-700 hover:bg-blue-50"
                                        >
                                            View Resume
                                        </a>
                                    )}
                                    <button
                                        type="button"
                                        onClick={() => handleCandidateCancel(candidate._id)}
                                        className="min-h-11 rounded-md border border-red-600 px-4 py-2 font-medium text-red-700 hover:bg-red-50"
                                    >
                                        Cancel Application
                                    </button>
                                </div>
                            </article>
                        );
                    }) : (
                        <p className="rounded-lg border border-gray-200 p-4 text-center text-gray-600">No candidates found.</p>
                    )}
                </div>
                <div className="hidden overflow-x-auto md:block">
                <table className="w-full text-sm text-left text-gray-500">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-100">
                        <tr>
                            <th scope="col" className="px-6 py-3">Name</th>
                            <th scope="col" className="px-6 py-3">Email</th>
                            <th scope="col" className="px-6 py-3">Phone</th>
                            <th scope="col" className="px-6 py-3">Job Position</th>
                            <th scope="col" className="px-6 py-3">Company</th>
                            <th scope="col" className="px-6 py-3">Applied At</th>
                            <th scope="col" className="px-6 py-3">Resume Link</th>
                            <th scope="col" className="px-6 py-3 text-center">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {candidates.length > 0 ? (
                            candidates.map((candidate) => {
                                const resumeUrl = getSafeResumeUrl(candidate.resume);
                                return (
                                <tr key={candidate._id} className="bg-white border-b border-gray-200 hover:bg-gray-50">
                                    <td className="px-6 py-4 font-medium text-gray-900">{candidate.fullName}</td>
                                    <td className="px-6 py-4">{candidate.email}</td>
                                    <td className="px-6 py-4">{candidate.phone}</td>
                                    <td className="px-6 py-4">{candidate.jobPosition}</td>
                                    <td className="px-6 py-4">{candidate.jobCompany}</td>
                                    <td className="px-6 py-4">{new Date(candidate.appliedAt).toLocaleDateString()}</td>
                                    <td className="px-6 py-4 text-center">
                                        <div className="flex justify-center space-x-4">
                                            {resumeUrl ? (
                                                <a
                                                    href={resumeUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-blue-700 hover:text-white border border-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2"
                                                >
                                                    Resume Link
                                                </a>
                                            ) : (
                                                <span className="text-gray-500">Unavailable</span>
                                            )}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <div className="flex justify-center space-x-4">
                                            <button
                                                onClick={() => handleCandidateCancel(candidate._id)}
                                                className="text-red-600 hover:underline"
                                            >
                                                Cancel
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                                );
                            })
                        ) : (
                            <tr>
                                <td colSpan="8" className="px-6 py-4 text-center">
                                    No candidates found.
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

export default ManageCandidates;