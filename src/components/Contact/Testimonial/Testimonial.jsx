import { useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { useReducedMotion } from 'motion/react';
import { Reveal } from '../../motion/MotionPrimitives';

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

const Testimonial = () => {
    const reduceMotion = useReducedMotion();
    const [testimonials, setTestimonials] = useState([]);

    useEffect(() => {
        const fetchTestimonials = async () => {
            try {
                const response = await fetch('/testimonials.json');
                const data = await response.json();
                setTestimonials(data);
            } catch (error) {
                console.error(error.message);
            }
        }
        fetchTestimonials();
    }, []);

    return (
        <div>
            <Reveal className='w-11/12 md:w-1/2 mx-auto text-center'>
                <h2 className='text-4xl font-bold mb-4'>Our Happy Customer</h2>
                <p className='text-gray-500 text-sm'>
                    When it comes to choosing the right web hosting provider, we know how easy it is to get overwhelmed with the number.
                </p>
            </Reveal>

            <Swiper
                spaceBetween={20}
                modules={[Autoplay, Pagination]}
                autoplay={reduceMotion ? false : {
                    delay: 3000,
                    disableOnInteraction: true,
                }}
                pagination={{ clickable: true }}
                className="mySwiper w-11/12 max-w-screen-2xl mx-auto my-16 pb-8"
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
                }}
            >
                {
                    testimonials.map((testimonial, index) => (
                        <SwiperSlide key={index} className="h-auto">
                            <div className='flex h-full flex-col gap-6'>
                                <div className="mx-auto flex-1 bg-white border border-gray-200 rounded-lg shadow-md p-6">
                                    <div className="relative">
                                        <p className="text-gray-700 text-base">
                                            {testimonial.review}
                                        </p>
                                        <div className="absolute -bottom-10 w-8 h-8 bg-white border border-t-white border-l-white rotate-45"></div>
                                    </div>
                                </div>
                                <div className="flex items-center ml-3 mt-3">
                                    <div className="shrink-0 transition-transform duration-500 ease-in-out transform hover:scale-110 motion-reduce:transform-none motion-reduce:transition-none">
                                        <img className="w-14 h-14 rounded-full" src={`${testimonial.image}`} alt={`${testimonial.name} image`} />
                                    </div>
                                    <div className="flex-1 min-w-0 ms-4">
                                        <p className="text-sm font-medium text-gray-900 truncate">
                                            {testimonial.name}
                                        </p>
                                        <p className="text-sm text-gray-500 truncate">
                                            {testimonial.title}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))
                }
            </Swiper>
        </div>
    );
};

export default Testimonial;
