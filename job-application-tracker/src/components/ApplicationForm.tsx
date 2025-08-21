import React, { useState } from 'react';

const ApplicationForm = ({ onSubmit, initialData }) => {
    const [companyName, setCompanyName] = useState(initialData ? initialData.companyName : '');
    const [role, setRole] = useState(initialData ? initialData.role : '');
    const [status, setStatus] = useState(initialData ? initialData.status : '');
    const [dateApplied, setDateApplied] = useState(initialData ? initialData.dateApplied : '');
    const [extraDetails, setExtraDetails] = useState(initialData ? initialData.extraDetails : '');

    const handleSubmit = (e) => {
        e.preventDefault();
        const applicationData = {
            companyName,
            role,
            status,
            dateApplied,
            extraDetails,
        };
        onSubmit(applicationData);
        resetForm();
    };

    const resetForm = () => {
        setCompanyName('');
        setRole('');
        setStatus('');
        setDateApplied('');
        setExtraDetails('');
    };

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label>Company Name:</label>
                <input
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    required
                />
            </div>
            <div>
                <label>Role:</label>
                <input
                    type="text"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    required
                />
            </div>
            <div>
                <label>Status:</label>
                <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    required
                >
                    <option value="">Select Status</option>
                    <option value="Applied">Applied</option>
                    <option value="Interviewing">Interviewing</option>
                    <option value="Offer">Offer</option>
                    <option value="Rejected">Rejected</option>
                </select>
            </div>
            <div>
                <label>Date Applied:</label>
                <input
                    type="date"
                    value={dateApplied}
                    onChange={(e) => setDateApplied(e.target.value)}
                    required
                />
            </div>
            <div>
                <label>Extra Details:</label>
                <textarea
                    value={extraDetails}
                    onChange={(e) => setExtraDetails(e.target.value)}
                />
            </div>
            <button type="submit">Submit</button>
        </form>
    );
};

export default ApplicationForm;