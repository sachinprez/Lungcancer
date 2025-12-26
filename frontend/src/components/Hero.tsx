import React from 'react';

const Hero: React.FC = () => {
    return (
        <section className="hero">
            <div className="hero-content animate-fade-in">
                <h1>AI-Powered Lung Condition Classifier</h1>
                <p className="hero-subtitle">
                Lung Cancer Detection employs deep learning to analyze chest CT scans and classify lung conditions in real time. Designed with a modern microservice architecture, it ensures both scalability and reliability. It's a full-stack web application that uses deep learning to identify lung conditions from chest CT scan images. Users can easily upload scans through a user-friendly React frontend, which interacts with a Node.js backend. The backend then sends the images to a Python Flask AI service, where a PyTorch ResNet-50 model—trained on lung cancer datasets—performs the classification.
                </p>
                <a href="#upload" className="cta-button">
                    Try It Now
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="5" y1="12" x2="19" y2="12" />
                        <polyline points="12 5 19 12 12 19" />
                    </svg>
                </a>
            </div>
        </section>
    );
};

export default Hero;
