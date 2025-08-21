import React from 'react';
import { useParams } from 'react-router-dom';

const Applications: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    
    // Fetch application details based on the id
    // This is a placeholder for the actual data fetching logic
    const application = {
        companyName: 'Example Company',
        role: 'Software Engineer',
        status: 'Applied',
        dateApplied: '2023-10-01',
        extraDetails: 'Interview scheduled for next week.'
    };

    return (
        <div>
            <h1>Application Details</h1>
            <h2>{application.companyName}</h2>
            <p><strong>Role:</strong> {application.role}</p>
            <p><strong>Status:</strong> {application.status}</p>
            <p><strong>Date Applied:</strong> {application.dateApplied}</p>
            <p><strong>Extra Details:</strong> {application.extraDetails}</p>
        </div>
    );
};

export default Applications;