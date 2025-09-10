import React, { useState, useEffect } from 'react';

interface ImageWithLoaderProps {
    src: string;
    className: string;
}

const ImageWithLoader: React.FC<ImageWithLoaderProps> = ({ src, className }) => {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (!src) {
            setIsLoading(true); // Keep loading if no src
            return;
        }

        setIsLoading(true);
        const img = new Image();
        img.src = src;
        img.onload = () => setIsLoading(false);
        img.onerror = () => {
            setIsLoading(false); // Also stop loading on error
        };
    }, [src]);

    return (
        <div className={`relative overflow-hidden bg-gray-200 ${className}`}>
            <style>{`
                @keyframes shimmer {
                    100% { transform: translateX(100%); }
                }
                .animate-shimmer::after {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    transform: translateX(-100%);
                    background-image: linear-gradient(90deg, rgba(255, 255, 255, 0), rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0));
                    animation: shimmer 1.5s infinite;
                }
            `}</style>
            {isLoading && (
                <div className="absolute inset-0 animate-shimmer"></div>
            )}
            <img
                src={src}
                alt=""
                className={`w-full h-full object-cover transition-opacity duration-500 ${isLoading ? 'opacity-0' : 'opacity-100'}`}
                // To ensure the loading state is set to false even if the image is cached
                onLoad={() => setIsLoading(false)}
            />
        </div>
    );
};

export default ImageWithLoader;