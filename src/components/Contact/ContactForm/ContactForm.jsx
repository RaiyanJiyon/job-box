import { useForm } from 'react-hook-form';
import { MdMailOutline } from 'react-icons/md';
import Swal from 'sweetalert2';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { MotionButton, Reveal } from '../../motion/MotionPrimitives';

// eslint-disable-next-line react/prop-types
const FieldError = ({ message, id }) => {
    const reduceMotion = useReducedMotion();
    return (
        <div className="min-h-5" aria-live="polite">
            <AnimatePresence initial={false}>
                {message && (
                    <motion.span
                        id={id}
                        role="alert"
                        initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -3 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -3 }}
                        transition={{ duration: reduceMotion ? 0 : 0.16 }}
                        className="block text-red-500 text-sm"
                    >
                        {message}
                    </motion.span>
                )}
            </AnimatePresence>
        </div>
    );
};

const ContactForm = () => {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm();

    const onSubmit = (data) => {
        console.log(data); // Log the submitted data
        Swal.fire({
            title: "Form submitted successfully!",
            icon: "success",
            draggable: true
        });
        reset();
    };

    return (
        <div className="flex gap-10 w-11/12 max-w-screen-2xl mx-auto">
            <Reveal className='space-y-2 w-full'>
                <h3 className='text-blue-500 font-medium'>Contact us</h3>
                <h2 className='text-4xl font-bold'>Get in touch</h2>
                <p className='text-gray-500 text-lg'>
                    The right move at the right time saves your investment. Live the dream of expanding your business.
                </p>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 pt-6">
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                        {/* Full Name Field */}
                        <div>
                            <input
                                {...register("name", { required: "Name is required" })}
                                type="text"
                                id="name"
                                aria-invalid={Boolean(errors.name)}
                                aria-describedby={errors.name ? 'name-error' : undefined}
                                className="bg-gray-50 border border-blue-200 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 py-3 transition-colors duration-200"
                                placeholder="Enter your name"
                            />
                            <FieldError id="name-error" message={errors.name?.message} />
                        </div>
                        {/* Company Field (Optional) */}
                        <div>
                            <input
                                {...register("company")}
                                type="text"
                                id="company"
                                className="bg-gray-50 border border-blue-200 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 py-3 transition-colors duration-200"
                                placeholder="Company (Optional)"
                            />
                        </div>
                    </div>
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                        {/* Email Field */}
                        <div>
                            <input
                                {...register("email", {
                                    required: "Email is required",
                                    pattern: {
                                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                        message: "Invalid email address"
                                    }
                                })}
                                type="email"
                                id="email"
                                aria-invalid={Boolean(errors.email)}
                                aria-describedby={errors.email ? 'email-error' : undefined}
                                className="bg-gray-50 border border-blue-200 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 py-3 transition-colors duration-200"
                                placeholder="Your Email"
                            />
                            <FieldError id="email-error" message={errors.email?.message} />
                        </div>
                        {/* Phone Number Field */}
                        <div>
                            <input
                                {...register("phone", {
                                    required: "Phone number is required",
                                    minLength: {
                                        value: 10,
                                        message: "Phone number must be at least 10 digits"
                                    },
                                    maxLength: {
                                        value: 15,
                                        message: "Phone number cannot exceed 15 digits"
                                    }
                                })}
                                type="tel"
                                id="phone"
                                aria-invalid={Boolean(errors.phone)}
                                aria-describedby={errors.phone ? 'phone-error' : undefined}
                                className="bg-gray-50 border border-blue-200 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 py-3 transition-colors duration-200"
                                placeholder="Phone Number"
                            />
                            <FieldError id="phone-error" message={errors.phone?.message} />
                        </div>
                    </div>
                    {/* Tell Us About Yourself (Textarea) */}
                    <div>
                        <textarea
                            {...register("message", {
                                required: "Message is required",
                                minLength: {
                                    value: 10,
                                    message: "Message must be at least 10 characters"
                                }
                            })}
                            id="message"
                            aria-invalid={Boolean(errors.message)}
                            aria-describedby={errors.message ? 'message-error' : undefined}
                            rows="10"
                            className="bg-gray-50 border border-blue-200 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 py-3 transition-colors duration-200"
                            placeholder="Tell us about yourself"
                        ></textarea>
                        <FieldError id="message-error" message={errors.message?.message} />
                    </div>
                    <div className='flex flex-col-reverse md:flex-row justify-start md:items-center gap-6'>
                        {/* Submit Button */}
                        <MotionButton
                            type="submit"
                            className="flex justify-center items-center gap-1 w-auto text-white bg-[#3c65f5] hover:bg-[#05264e] font-bold rounded-lg text-sm px-5 py-3 text-center"
                        >
                            <MdMailOutline className='text-white text-lg' />
                            Send Message
                        </MotionButton>
                        {/* Terms and Conditions Checkbox */}
                        <div className="flex items-start">
                            <div className="flex items-center h-5">
                                <input
                                    {...register("terms", { required: "You must agree to the terms and conditions" })}
                                    id="remember"
                                    aria-invalid={Boolean(errors.terms)}
                                    aria-describedby={errors.terms ? 'terms-error' : undefined}
                                    type="checkbox"
                                    className="w-4 h-4 border border-blue-200 rounded-sm bg-gray-50 focus:ring-3 focus:ring-blue-300"
                                />
                            </div>
                            <label htmlFor="remember" className="ml-2 text-sm font-medium text-gray-900">
                                By clicking contact us button, you agree to our terms and policy.
                            </label>
                            <FieldError id="terms-error" message={errors.terms?.message} />
                        </div>
                    </div>
                </form>
            </Reveal>
            <div className="hidden lg:mt-0 lg:col-span-5 lg:flex h-1/2">
                <img
                    className='rounded-3xl'
                    src="https://jobbox-nextjs-v3.vercel.app/assets/imgs/page/contact/img.png"
                    alt="Contact Us Illustration"
                />
            </div>
        </div>
    );
};

export default ContactForm;
