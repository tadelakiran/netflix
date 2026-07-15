import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';

const Profile = () => {
    const { id } = useParams();  
    const [userData, setUserData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchUserProfile = async () => {
            try {
                const res = await axios.get(`http://localhost:4040/profile/${id}`);
                setUserData(res.data);
            } catch (err) {
                setError("Failed to load profile.");
                console.error("Profile fetch error:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchUserProfile();
    }, [id]);

    if (loading) return <div>Loading...</div>;
    if (error) return <div style={{color:"red"}}>{error}</div>;
    
    return (
        <div>
            <h3>Profile</h3>
            <p><strong>First Name:</strong> {userData.firstname}</p>
            <p><strong>Last Name:</strong> {userData.lastname}</p>
            <p><strong>Email:</strong> {userData.email}</p>
            <p><strong>Mobile Number:</strong> {userData.mobile}</p>
            <p><strong>Age:</strong> {userData.age}</p>
            <p><strong>Gender:</strong> {userData.gender}</p>
        </div>
    );
};

export default Profile;
