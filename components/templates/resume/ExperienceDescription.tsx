import React from 'react';
import { Experience } from '../../../types';

export const ExperienceDescription: React.FC<{ exp: Experience, className?: string, bulletClassName?: string }> = ({ 
    exp, 
    className = "text-sm text-gray-600 leading-relaxed", 
    bulletClassName = "list-disc list-outside ml-4 space-y-1 mt-1" 
}) => {
    const descriptionText = exp.description || "";
    // Auto-detect if content looks like a bulleted list
    const looksLikeBullets = descriptionText.split('\n').every(line => line.trim() === '' || /^[*\-•]\s+/.test(line.trim())) || descriptionText.includes('•');
    const shouldShowBullets = exp.useBullets || (looksLikeBullets && descriptionText.trim() !== '');

    if (shouldShowBullets) {
        // Split by newlines. If there are no newlines but there are bullets, split by bullet characters
        let lines = descriptionText.split('\n');
        if (lines.length <= 2 && descriptionText.includes('•')) {
            lines = descriptionText.split('•');
        }

        return (
            <ul className={`${className} ${bulletClassName}`}>
                {lines.filter(d => d.trim()).map((bullet, i) => (
                    <li key={i}>{bullet.replace(/^[*\-•\s]+/, '').trim()}</li>
                ))}
            </ul>
        );
    }
    return <p className={`${className} whitespace-pre-wrap`}>{descriptionText}</p>;
};
