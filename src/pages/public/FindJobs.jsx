import { useEffect, useRef, useState } from 'react';
import { searchJobs } from '../../services/mockData';
import Card from '../../components/findJob/Card/Card';
import JobSearchSection from '../../components/findJob/JobSearchSection/JobSearchSection';
import useScrollToTop from '../../hooks/useScrollToTop';
import { Helmet } from 'react-helmet-async';
import Loader from '../../components/common/Loader/Loader';
import { useSearchParams } from 'react-router-dom';
import { Reveal, Stagger, StaggerItem } from '../../components/motion/MotionPrimitives';

const FindJobs = () => {
    useScrollToTop();
    const [jobs, setJobs] = useState([]);
    const [totalJobs, setTotalJobs] = useState(0);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [searchQuery, setSearchQuery] = useState(''); // State for the search query
    const [loading, setLoading] = useState(true);
    const hasShownResults = useRef(false);
    const [searchParams] = useSearchParams();
    const category = searchParams.get('category') || '';

    useEffect(() => {
        const fetchJobs = async () => {
            try {
                setLoading(true);
                const response = await searchJobs({ page: currentPage, limit: 10, search: searchQuery, category });
                setJobs(response.data);
                setTotalPages(response.pagination.totalPages);
                setTotalJobs(response.pagination.totalItems);
            } catch (error) {
                console.error(error.message);
            } finally {
                setLoading(false);
            }
        };
        fetchJobs();
    }, [category, currentPage, searchQuery]);

    useEffect(() => {
        if (!loading && jobs.length > 0) hasShownResults.current = true;
    }, [jobs, loading]);

    const handlePageChange = (newPage) => {
        if (newPage >= 1 && newPage <= totalPages) {
            window.scrollTo(0, 0);
            setCurrentPage(newPage);
        }
    };

    const handleSearch = (query) => {
        setSearchQuery(query); // Update the search query
        setCurrentPage(1); // Reset to the first page when searching
    };

    return (
        <div className='w-11/12 max-w-screen-2xl mx-auto'>
            <Helmet>
                <title>Find Jobs | Job Box</title>
            </Helmet>
            <Reveal className='mt-4'>
                <JobSearchSection totalJobs={totalJobs} onSearch={handleSearch} />
            </Reveal>
            {loading ? <Loader /> : <Stagger className='grid items-stretch grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 my-16' stagger={0.06} initial={hasShownResults.current ? false : "hidden"}>
                {jobs.map((job) => (
                    <StaggerItem key={job._id}><Card job={job} /></StaggerItem>
                ))}
            </Stagger>}
            <nav className='flex justify-center mb-10' aria-label="Page navigation example">
                <ul className="flex items-center -space-x-px h-10 text-base">
                    {/* Previous Button */}
                    <li>
                        <button
                            onClick={() => handlePageChange(currentPage - 1)}
                            disabled={currentPage === 1}
                            className="flex items-center justify-center px-4 h-10 ms-0 leading-tight text-gray-500 bg-white border border-e-0 border-gray-300 rounded-s-lg hover:bg-gray-100 hover:text-gray-700"
                        >
                            <span className="sr-only">Previous</span>
                            <svg className="w-3 h-3 rtl:rotate-180" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 6 10">
                                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 1 1 5l4 4" />
                            </svg>
                        </button>
                    </li>

                    {/* Truncated Pagination */}
                    {totalPages <= 7 ? (
                        // Show all pages if total pages are small
                        Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNumber) => (
                            <li key={pageNumber}>
                                <button
                                    onClick={() => handlePageChange(pageNumber)}
                                    className={`flex items-center justify-center px-4 h-10 leading-tight ${pageNumber === currentPage
                                            ? 'text-blue-600 border border-blue-300 bg-blue-50 hover:bg-blue-100 hover:text-blue-700'
                                            : 'text-gray-500 bg-white border border-gray-300 hover:bg-gray-100 hover:text-gray-700'
                                        }`}
                                >
                                    {pageNumber}
                                </button>
                            </li>
                        ))
                    ) : (
                        <>
                            {/* Always show the first page */}
                            <li>
                                <button
                                    onClick={() => handlePageChange(1)}
                                    className={`flex items-center justify-center px-4 h-10 leading-tight ${currentPage === 1
                                            ? 'text-blue-600 border border-blue-300 bg-blue-50 hover:bg-blue-100 hover:text-blue-700'
                                            : 'text-gray-500 bg-white border border-gray-300 hover:bg-gray-100 hover:text-gray-700'
                                        }`}
                                >
                                    1
                                </button>
                            </li>

                            {/* Ellipsis if current page is greater than 3 */}
                            {currentPage > 3 && (
                                <li>
                                    <span className="flex items-center justify-center px-4 h-10 leading-tight text-gray-500 bg-white border border-gray-300">
                                        ...
                                    </span>
                                </li>
                            )}

                            {/* Show pages around the current page */}
                            {Array.from({ length: 3 }, (_, i) => currentPage - 1 + i)
                                .filter((pageNumber) => pageNumber > 1 && pageNumber < totalPages)
                                .map((pageNumber) => (
                                    <li key={pageNumber}>
                                        <button
                                            onClick={() => handlePageChange(pageNumber)}
                                            className={`flex items-center justify-center px-4 h-10 leading-tight ${pageNumber === currentPage
                                                    ? 'text-blue-600 border border-blue-300 bg-blue-50 hover:bg-blue-100 hover:text-blue-700'
                                                    : 'text-gray-500 bg-white border border-gray-300 hover:bg-gray-100 hover:text-gray-700'
                                                }`}
                                        >
                                            {pageNumber}
                                        </button>
                                    </li>
                                ))}

                            {/* Ellipsis if current page is far from the last page */}
                            {currentPage < totalPages - 2 && (
                                <li>
                                    <span className="flex items-center justify-center px-4 h-10 leading-tight text-gray-500 bg-white border border-gray-300">
                                        ...
                                    </span>
                                </li>
                            )}

                            {/* Always show the last page */}
                            <li>
                                <button
                                    onClick={() => handlePageChange(totalPages)}
                                    className={`flex items-center justify-center px-4 h-10 leading-tight ${currentPage === totalPages
                                            ? 'text-blue-600 border border-blue-300 bg-blue-50 hover:bg-blue-100 hover:text-blue-700'
                                            : 'text-gray-500 bg-white border border-gray-300 hover:bg-gray-100 hover:text-gray-700'
                                        }`}
                                >
                                    {totalPages}
                                </button>
                            </li>
                        </>
                    )}

                    {/* Next Button */}
                    <li>
                        <button
                            onClick={() => handlePageChange(currentPage + 1)}
                            disabled={currentPage === totalPages}
                            className="flex items-center justify-center px-4 h-10 leading-tight text-gray-500 bg-white border border-gray-300 rounded-e-lg hover:bg-gray-100 hover:text-gray-700"
                        >
                            <span className="sr-only">Next</span>
                            <svg className="w-3 h-3 rtl:rotate-180" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 6 10">
                                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 9 4-4-4-4" />
                            </svg>
                        </button>
                    </li>
                </ul>
            </nav>
        </div>
    );
};

export default FindJobs;
