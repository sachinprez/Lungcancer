import React from 'react';

const Classifications: React.FC = () => {
    return (
        <section className="classifications">
            <div className="section-container">
                <h2 className="section-title">What We Detect</h2>
                <p className="section-subtitle">Our AI model classifies chest CT scans into 4 categories</p>
                <div className="classifications-grid">
                    <div className="classification-card normal animate-slide-up" style={{ animationDelay: '0s' }}>
                        <div className="classification-icon success">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="12" cy="12" r="10" />
                                <line x1="12" y1="8" x2="12" y2="12" />
                                <line x1="12" y1="16" x2="12.01" y2="16" />
                            </svg>
                        </div>
                        <h3><b>Normal</b></h3>
                        <p><b>Healthy lung tissue with no signs of malignancy</b></p>
                        <p>Tips: Eat well, exercise, avoid smoking, check lungs regularly.</p>
                    </div>
                    <div className="classification-card warning animate-slide-up" style={{ animationDelay: '0.1s' }}>
                        <div className="classification-icon warning">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="12" cy="12" r="10" />
                                <line x1="12" y1="8" x2="12" y2="12" />
                                <line x1="12" y1="16" x2="12.01" y2="16" />
                            </svg>
                        </div>
                        <h3><b>Adenocarcinoma</b></h3>
                        <p><b>Most common type, starting in mucus-producing cells</b></p>
                        <p>Tips: Follow treatment, eat healthy, avoid irritants, exercise gently.</p>
                    </div>
                    <div className="classification-card warning animate-slide-up" style={{ animationDelay: '0.2s' }}>
                        <div className="classification-icon warning">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="12" cy="12" r="10" />
                                <line x1="12" y1="8" x2="12" y2="12" />
                                <line x1="12" y1="16" x2="12.01" y2="16" />
                            </svg>
                        </div>
                        <h3><b>Squamous Cell Carcinoma</b></h3>
                        <p><b>Cancer arising from flat cells lining the airways</b></p>
                        <p>Tips: Early detection, follow treatment, maintain immunity.</p>
                    </div>
                    <div className="classification-card animate-slide-up" style={{ animationDelay: '0.3s' }}>
                        <div className="classification-icon warning">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="12" cy="12" r="10" />
                                <line x1="12" y1="8" x2="12" y2="12" />
                                <line x1="12" y1="16" x2="12.01" y2="16" />
                            </svg>
                        </div>
                        <h3><b>Large Cell Carcinoma</b></h3>
                        <p><b>Fast-growing cancer in any part of the lung</b></p>
                        <p>Tips: Follow therapy, avoid smoking, eat supportive diet, monitor lungs.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Classifications;
