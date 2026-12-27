import { useEffect, useState } from 'react';
import SectionTitle from '../../common/SectionTitle';
import JobCard from '../../JobCard.jsx/JobCard';
import { getJobs } from '../../../services/mockData';
import { jobCategories } from '../../../data/jobCategories';

const JobCardsList = () => {
    const [jobs, setJobs] = useState([]);
    const [activeCategory, setActiveCategory] = useState('Software');

    useEffect(() => {
        const fetchJobs = async () => {
            try {
                setJobs(await getJobs());
            } catch (error) {
                console.error(error);
            }
        };
        fetchJobs();
    }, []);

    // Filter jobs based on active category
    const filteredJobs =
        activeCategory === 'All'
            ? jobs
            : jobs.filter(job => job.category === activeCategory);

    return (
        <div>
            {/* Section Title */}
            <SectionTitle title="Jobs of the day" description="Search and connect with the right candidates faster." />

            {/* Button Container */}
            <div className='flex flex-wrap justify-evenly gap-4 max-w-screen-2xl w-11/12 mx-auto mt-6'>
                {jobCategories.map(({ name: category, image }) => (
                    <button
                        key={category}
                        className={`flex items-center gap-1 border font-bold px-2 py-3 rounded-lg text-sm ${activeCategory === category
                            ? 'border-blue-600'
                            : 'border-gray-500 hover:border-blue-600'
                            }`}
                        onClick={() => setActiveCategory(category)}
                    >
                        <img
                            className='w-5'
                            src={image}
                            alt=""
                        />
                        {category}
                    </button>
                ))}
            </div>

            {/* Job Cards */}
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-11/12 max-w-screen-2xl mx-auto mt-14'>
                {filteredJobs.length > 0 ? (
                    filteredJobs.map((job) => <JobCard key={job._id} job={job} />)
                ) : (
                    <p className="text-center col-span-full">No jobs available in this category.</p>
                )}
            </div>
        </div>
    );
};

export default JobCardsList;
