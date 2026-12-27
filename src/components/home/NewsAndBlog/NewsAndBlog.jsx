import React, { useEffect, useState } from 'react';
import SectionTitle from '../../common/SectionTitle';
import { Link } from 'react-router-dom';
import { Stagger, StaggerItem } from '../../motion/MotionPrimitives';

const NewsAndBlog = () => {
    const [news, setNews] = useState([]);

    useEffect(() => {
        const fetchNews = async () => {
            try {
                const response = await fetch('/news.json');
                const data = await response.json();
                setNews(data);
            } catch (error) {
                console.error(error.message);
            }
        };
        fetchNews();
    }, []);

    return (
        <section>
            <SectionTitle title="News and Blog" description="Get the latest news, updates and tips" />
            <Stagger key={news.length} className='grid items-stretch grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-11/12 max-w-screen-2xl mx-auto mt-14'>
                {
                    news.map((news, idx) => (
                        <StaggerItem key={idx} className="flex h-full flex-col bg-white border border-gray-200 rounded-lg shadow-sm px-3 pt-3">
                            <Link className=''>
                                <img className="w-full rounded-lg transition-transform duration-500 ease-in-out transform hover:scale-110 motion-reduce:transform-none motion-reduce:transition-none" src={`${news.image}`} alt={`${news.title} image`} />
                            </Link>
                            <button type="button" className="my-5 px-3 py-1 text-xs font-medium text-center text-blue-400 hover:text-black bg-[#e0e6f7] rounded-md hover:bg-[#e0e6f1]">{news.category}</button>
                            <div className="flex flex-1 flex-col">
                                <a href="#">
                                    <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900">
                                        {news.title}
                                    </h5>
                                </a>
                                <p className="mb-3 font-normal text-gray-700">
                                    {news.description}
                                </p>

                                <div className="mt-auto py-3 sm:py-4">
                                    <div className="flex items-center">
                                        <div className="shrink-0">
                                            <img src={`${news.author.photoUrl}`} alt={`${news.author.name} image`} />
                                        </div>
                                        <div className="flex-1 min-w-0 ms-4">
                                            <p className="text-sm font-medium text-black truncate">
                                            {news.author.name}
                                            </p>
                                            <p className="text-sm text-gray-500 truncate dark:text-gray-400">
                                                {news.postedDate}
                                            </p>
                                        </div>
                                        <div className="inline-flex items-center text-base font-semibold text-gray-900 dark:text-white">
                                            {news.timeToRead}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </StaggerItem>
                    ))
                }

            </Stagger>
        </section>
    );
};

export default NewsAndBlog;
