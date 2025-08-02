
import React from 'react';

const ContactSection: React.FC = () => {
    return (
        <section id="contact" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24" aria-label="Contact">
            <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-[#0a192f]/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
                <h2 className="text-sm font-bold uppercase tracking-widest text-gray-200">Contact</h2>
            </div>
            <div className="animate-fade-in-up" style={{ animationDelay: '400ms', opacity: 0 }}>
                <h2 className="text-2xl font-bold tracking-tight text-gray-200 sm:text-3xl">Get In Touch</h2>
                <p className="mt-4 max-w-lg leading-normal">
                    I'm currently open to new opportunities and collaborations. Whether you have a question or just want to say hi, feel free to reach out. I'll do my best to get back to you!
                </p>
                <div className="mt-6">
                    <a className="inline-block rounded-md border border-indigo-400 px-6 py-3 text-sm font-semibold text-indigo-400 transition hover:bg-indigo-400/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400" href="mailto:hanzalahzaman927@gmail.com">
                        Say Hello
                    </a>
                </div>
                 <div className="mt-8">
                    <p className="text-sm">
                        <span className="font-semibold text-gray-200">Email:</span> <a href="mailto:hanzalahzaman927@gmail.com" className="hover:text-indigo-400">hanzalahzaman927@gmail.com</a>
                    </p>
                    <p className="text-sm mt-2">
                        <span className="font-semibold text-gray-200">Phone:</span> <a href="tel:+923165180043" className="hover:text-indigo-400">+92 316 5180043</a>
                    </p>
                    <p className="text-sm mt-2">
                        <span className="font-semibold text-gray-200">Location:</span> Karachi, Pakistan
                    </p>
                </div>
            </div>
        </section>
    );
};

export default ContactSection;