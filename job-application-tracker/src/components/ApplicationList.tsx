import React, { useEffect, useState } from 'react';
import { JobApplication } from '../types';
import './ApplicationList.css';

const ApplicationList: React.FC = () => {
    const [applications, setApplications] = useState<JobApplication[]>([]);
    const [filter, setFilter] = useState('');
    const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

    useEffect(() => {
        const fetchApplications = async () => {
            const response = await fetch('http://localhost:3000/applications');
            const data = await response.json();
            setApplications(data);
        };
        fetchApplications();
    }, []);

    const handleDelete = async (id: number) => {
        await fetch(`http://localhost:3000/applications/${id}`, {
            method: 'DELETE',
        });
        setApplications(applications.filter(app => app.id !== id));
    };

    const filteredApplications = applications.filter(app =>
        app.companyName.toLowerCase().includes(filter.toLowerCase())
    );

    const sortedApplications = filteredApplications.sort((a, b) => {
        if (sortOrder === 'asc') {
            return a.dateApplied.localeCompare(b.dateApplied);
        } else {
            return b.dateApplied.localeCompare(a.dateApplied);
        }
    });

    return (
        <div className="application-list">
            <input
                type="text"
                placeholder="Filter by company name"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
            />
            <select onChange={(e) => setSortOrder(e.target.value as 'asc' | 'desc')}>
                <option value="asc">Sort by Date Applied (Asc)</option>
                <option value="desc">Sort by Date Applied (Desc)</option>
            </select>
            <ul>
                {sortedApplications.map(app => (
                    <li key={app.id}>
                        <h3>{app.role} at {app.companyName}</h3>
                        <p>Status: {app.status}</p>
                        <p>Date Applied: {app.dateApplied}</p>
                        <button onClick={() => handleDelete(app.id)}>Delete</button>
                        <button>Edit</button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default ApplicationList;