import React from 'react';
import ApplicationList from '../components/ApplicationList';

const Home: React.FC = () => {
    return (
        <div>
            <h1>Job Application Tracker</h1>
            <ApplicationList />
        </div>
    );
};

export default Home;