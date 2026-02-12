import React, { useState, ReactElement } from 'react';

const Stepper = ({
    initialStep = 1,
    onStepChange = () => { },
    onFinalStepCompleted = () => { },
    backButtonText = "Back",
    nextButtonText = "Next",
    children,
    theme
}) => {
    const [currentStep, setCurrentStep] = useState(initialStep);
    const steps = React.Children.toArray(children);
    const totalSteps = steps.length;

    const handleNext = () => {
        if (currentStep < totalSteps) {
            const nextStep = currentStep + 1;
            setCurrentStep(nextStep);
            onStepChange(nextStep);
        } else {
            onFinalStepCompleted();
        }
    };

    const handleBack = () => {
        if (currentStep > 1) {
            const prevStep = currentStep - 1;
            setCurrentStep(prevStep);
            onStepChange(prevStep);
        }
    };

    const progress = (currentStep / totalSteps) * 100;

    return (
        <div className="w-full max-w-4xl mx-auto p-6 rounded-2xl border"
            style={{
                borderColor: `${theme.accent}40`,
                background: `${theme.bg1}40`
            }}>

            {/* Progress Bar */}
            <div className="w-full h-2 rounded-full mb-8 relative" style={{ background: `${theme.accent}20` }}>
                <div
                    className="h-full rounded-full transition-all duration-300 ease-out"
                    style={{
                        width: `${progress}%`,
                        background: theme.accent
                    }}
                />
            </div>

            {/* Step Content */}
            <div className="min-h-[300px] mb-8 transition-all duration-300">
                {steps[currentStep - 1]}
            </div>

            {/* Navigation Buttons */}
            <div className="flex justify-between items-center mt-6 pt-6 border-t" style={{ borderColor: `${theme.accent}20` }}>
                <button
                    onClick={handleBack}
                    disabled={currentStep === 1}
                    className={`px-6 py-2 rounded-lg font-medium transition-all duration-300 ${currentStep === 1 ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105'}`}
                    style={{
                        color: theme.text,
                        background: 'transparent',
                        border: `1px solid ${theme.accent}`
                    }}
                >
                    {backButtonText}
                </button>

                <div className="text-sm font-medium" style={{ color: `${theme.text}80` }}>
                    Work {currentStep} of {totalSteps}
                </div>

                <button
                    onClick={handleNext}
                    className="px-6 py-2 rounded-lg font-medium transition-all duration-300 hover:scale-105"
                    style={{
                        background: theme.accent,
                        color: theme.bgColor || '#fff' // Assuming accent text color contrast
                    }}
                >
                    {currentStep === totalSteps ? 'Finish' : nextButtonText}
                </button>
            </div>
        </div>
    );
};

export const Step = ({ children }) => {
    return <div className="animate-fade-in">{children}</div>;
};

export default Stepper;
