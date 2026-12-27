import { useEffect, useState } from 'react';
import SectionTitle from '../../common/SectionTitle';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { jobCategories } from '../../../data/jobCategories';

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/autoplay";
import { getJobs } from '../../../services/mockData';
import { Reveal } from '../../motion/MotionPrimitives';
import { useReducedMotion } from 'motion/react';

const BrowseCategory = () => {
    const reduceMotion = useReducedMotion();
    const [jobs, setJobs] = useState([]);

    useEffect(() => {
        const fetchJobs = async () => {
            try {
                setJobs(await getJobs());
            } catch (error) {
                console.error(error.message);
            }
        }
        fetchJobs();
    }, []);

    return (
        <section className='w-11/12 max-w-screen-2xl mx-auto'>
            <Reveal className='mb-14'>
                <SectionTitle title="Browse by category" description={`Find the job that’s perfect for you. Browse ${jobs.length} sample jobs`} />
            </Reveal>

            <Reveal delay={0.06}>
            <Swiper
                spaceBetween={20}
                navigation={{
                    prevEl: ".swiper-button-prev",
                    nextEl: ".swiper-button-next",
                }}
                autoplay={reduceMotion ? false : {
                    delay: 3000, // Time delay for autoplay in milliseconds
                    disableOnInteraction: false, // Autoplay won't be disabled after user interactions
                }}
                modules={[Navigation, Autoplay]}
                className="mySwiper"
                breakpoints={{
                    0: {
                        slidesPerView: 1,
                        spaceBetween: 10,
                    },
                    640: {
                        slidesPerView: 2,
                        spaceBetween: 20,
                    },
                    768: {
                        slidesPerView: 2,
                        spaceBetween: 30,
                    },
                    1024: {
                        slidesPerView: 3,
                        spaceBetween: 40,
                    },
                    1280: {
                        slidesPerView: 4,
                        spaceBetween: 40,
                    },
                    1500: {
                        slidesPerView: 5,
                        spaceBetween: 40,
                    },
                }}
            >
                {jobCategories.map(({ name: category, image }, idx) => {
                    const categoryJobs = jobs.filter(job => job.category === category);
                    return (
                <SwiperSlide key={idx} className="h-auto">
                            <div className='h-full'>
                                    <Link to={`/jobs?category=${encodeURIComponent(category)}`} className="flex h-full flex-col p-6 bg-white border border-gray-200 rounded-xl shadow-sm hover:bg-gray-100 transition-[transform,box-shadow,background-color] duration-200 hover:-translate-y-1 hover:shadow-md motion-reduce:transform-none motion-reduce:transition-none">
                                    <div className='flex xl:flex-col gap-2 xl:gap-0'>
                                        <div className='mb-2'>
                                            <img src={image} alt="" />
                                        </div>

                                        <div>
                                            <h5 className="mb-1 text-xl font-bold tracking-tight text-gray-900">{category}</h5>

                                            <p className="font-normal text-gray-700">{categoryJobs.length} Jobs Available</p>
                                        </div>
                                    </div>
                                </Link>
                            </div>
                        </SwiperSlide>
                    );
                })}
            </Swiper>
            </Reveal>
        </section>
    );
};

export default BrowseCategory;
