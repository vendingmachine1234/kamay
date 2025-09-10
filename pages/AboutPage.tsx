import React from 'react';
import { UserCircleIcon, SparklesIcon, BriefcaseIcon } from '../components/icons';
import ImageWithLoader from '../components/shared/ImageWithLoader';

interface AboutPageProps {
    onNavigateHome: () => void;
}

const teamMembers = [
    { name: 'Alex Johnson', title: 'CEO & Founder', image: 'https://picsum.photos/400/400?random=7' },
    { name: 'Maria Garcia', title: 'Lead Software Engineer', image: 'https://picsum.photos/400/400?random=8' },
    { name: 'David Chen', title: 'Head of Product', image: 'https://picsum.photos/400/400?random=9' },
    { name: 'Sarah Lee', title: 'UX/UI Design Lead', image: 'https://picsum.photos/400/400?random=10' },
];

const values = [
    {
        icon: <UserCircleIcon className="w-8 h-8 text-primary" />,
        title: "Customer-Centric",
        description: "We put our customers at the heart of everything we do, ensuring a personalized and supportive experience."
    },
    {
        icon: <SparklesIcon className="w-8 h-8 text-primary" />,
        title: "Innovation",
        description: "We constantly explore new technologies to make travel booking simpler, smarter, and more enjoyable."
    },
    {
        icon: <BriefcaseIcon className="w-8 h-8 text-primary" />,
        title: "Integrity",
        description: "We believe in transparent pricing, honest reviews, and a trustworthy platform for all our users."
    }
]

const AboutPage: React.FC<AboutPageProps> = ({ onNavigateHome }) => {
    return (
        <div className="bg-gray-50">
            <div className="container mx-auto px-4 py-16">
                {/* Hero Section */}
                <div className="text-center max-w-4xl mx-auto mb-20">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Our Mission: Redefining Hospitality</h1>
                    <p className="text-lg md:text-xl text-gray-600">
                        We are a team of innovators and technologists passionate about simplifying your hotel experience. Our mission is to create seamless, personalized, and unforgettable booking experiences for everyone, one stay at a time.
                    </p>
                </div>

                {/* Our Values Section */}
                <div className="mb-20">
                    <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">The Principles That Guide Us</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-5xl mx-auto">
                        {values.map(value => (
                            <div key={value.title} className="text-center p-6">
                                <div className="inline-block bg-primary/10 p-4 rounded-full mb-4">
                                    {value.icon}
                                </div>
                                <h3 className="text-xl font-bold mb-2">{value.title}</h3>
                                <p className="text-gray-600">{value.description}</p>
                            </div>
                        ))}
                    </div>
                </div>


                {/* Team Section */}
                <div className="bg-white p-10 rounded-lg shadow-md mb-16">
                     <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">Meet the Innovators</h2>
                     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {teamMembers.map((member) => (
                            <div key={member.name} className="text-center group">
                                <div className="relative w-40 h-40 mx-auto">
                                    <ImageWithLoader src={member.image} className="w-full h-full rounded-full shadow-lg transition-transform duration-300 group-hover:scale-105" />
                                     <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 rounded-full transition-all duration-300"></div>
                                </div>
                                <h3 className="text-xl font-bold text-gray-800 mt-4">{member.name}</h3>
                                <p className="text-primary">{member.title}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="text-center bg-primary/10 p-10 rounded-lg">
                    <h2 className="text-3xl font-bold text-gray-800 mb-4">Ready to Start Your Journey?</h2>
                    <p className="text-lg text-gray-600 mb-8">Let us help you find the perfect place to stay.</p>
                    <button onClick={onNavigateHome} className="bg-primary text-white font-bold py-3 px-8 rounded-lg hover:bg-primary-dark transition-colors text-lg">
                        Book Your Perfect Room
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AboutPage;