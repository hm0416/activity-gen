import { useState } from 'react';

function ActivityGen() {
    const [activity, setActivity] = useState('');
    const [loading, setLoading] = useState(false);
    const [selectedActivites, setSelectedActivities] = useState([]);

    const handleGenerate = async () => {
        // const randomIndex = Math.floor(Math.random() * activities.length);
        // const randomActivity = activities[randomIndex];
        // setActivity(randomActivity);
        setLoading(true);
        try {
            const response = await fetch('/api'); const data = await response.json();
            setActivity(data.activity);
        } catch {
            setActivity('Failed to fetch activity. Please try again.');
        } finally {
            setLoading(false);
        }
    }

    const handleSelect = () => {
        setSelectedActivities([...selectedActivites, activity]);
    }

    const handleClear = () => {
        setSelectedActivities([]);
    }

    return (
        <div className="activity-gen">
            <h1>Activity Generator</h1>
            <button onClick={handleGenerate} disabled={loading}>{loading ? 'Loading...' : 'Generate Activity'}</button>
            <p>{activity}</p>
            <button onClick={handleSelect}>Select This Activity</button>
            {selectedActivites.map((act, index) => <li key={index}>{act}</li>)}
            <button onClick={handleClear}>Clear List</button>
        </div>

    )
}

export default ActivityGen;