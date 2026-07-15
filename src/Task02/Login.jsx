import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const navigate = useNavigate();
    const [login, setLogin] = useState({
        email: "",
        password: ""
    });

    const handleSubmit = async (evt) => {
        evt.preventDefault();
        
        try {
            const res = await axios.post("http://localhost:4040/login", login);
            
            if (res.status === 200) {
                console.log("User Verified");
                const { userId } = res.data;   
                navigate(`/profile/${userId}`);   
            }
        } catch (err) {
            console.error("Login failed:", err.response?.data?.message || err.message);
        }
        
        setLogin({ email: "", password: "" });
    };

    const handleChange = (e) => {
        setLogin({ ...login, [e.target.name]: e.target.value });
    };

    return (
        <div style={{ margin: "10px" }}>
            <h3>Login</h3>
            <form onSubmit={handleSubmit}>
                <input type="email" placeholder="Enter Email" value={login.email} name="email" onChange={handleChange} /><br /><br />
                <input type="password" placeholder="Enter Password" value={login.password} name="password" onChange={handleChange} /><br /><br />
                <button type="submit">Login</button>
            </form>
        </div>
    );
};

export default Login;
