import { useState } from 'react';

const JobSearchSection = ({ totalJobs, onSearch }) => {
    const [query, setQuery] = useState(''); // Local state for the search input

    const handleSubmit = (e) => {
        e.preventDefault(); // Prevent form submission
        onSearch(query); // Call the parent function with the search query
    };

    return (
        <section className='rounded-2xl bg-[#f2f6fd] px-4 py-6 text-center sm:px-6 sm:py-8 md:py-10'>
            <h2 className='mb-4 text-2xl font-bold sm:text-3xl'>
                <span className='text-blue-600'>{totalJobs} Jobs</span> Available Now
            </h2>
            <p className='mx-auto w-full max-w-2xl text-sm font-medium text-gray-500'>
                Explore a wide range of exciting job opportunities available right now. Whether you're looking for your next big career move or a fresh start.
            </p>
            <form onSubmit={handleSubmit} className="mx-auto mt-6 w-full md:mt-10 md:w-4/5">
                <label htmlFor="default-search" className="mb-2 text-sm font-medium text-gray-900 sr-only">
                    Search
                </label>
                <div className="flex flex-col gap-3 sm:flex-row">
                    <div className="relative min-w-0 flex-1">
                        <div className="pointer-events-none absolute inset-y-0 start-0 flex items-center ps-3">
                            <svg
                                className="h-4 w-4 text-gray-500"
                                aria-hidden="true"
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 20 20"
                            >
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
                            type="search"
                            id="default-search"
                            className="block min-h-12 w-full rounded-lg bg-gray-50 py-3 ps-10 pe-4 text-sm text-gray-900 shadow-md focus:border-blue-500 focus:ring-blue-500"
                            placeholder="Search for job titles, companies, or keywords..."
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            required
                        />
                    </div>
                    <button
                        type="submit"
                        className="min-h-11 w-full rounded-lg bg-blue-700 px-5 py-3 text-sm font-medium text-white hover:bg-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-300 sm:w-auto sm:shrink-0"
                    >
                        Search
                    </button>
                </div>
            </form>
        </section>
    );
};

export default JobSearchSection;