import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Signup = () => {
    const navigate = useNavigate();
    const [userData, setUserData] = useState({
        name: "",
        email: "",
        number: "",
    });
    const [profile, setProfile] = useState(null);
    const [deleteUser , setDeleteUser] = useState({
        "email": ""
    });

    const handleChange = (evt) => {
        const { name, value } = evt.target;
        setUserData(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        axios.post('http://localhost:4040/sign-up', userData)
            .then(res => {
                console.log("Account Created Successfully");
                window.alert("Account Created Successfully");
                setUserData({ name: "", email: "", number: "" });
            
            })
            .catch(err => {
                console.error("Signup Error:", err);
            });
    };

    const ImageUpload = (e) => {
        setProfile(e.target.files[0]); // Store file object
    };

    const uploadImage = async (e) => {
        e.preventDefault();
        if (!profile) {
            window.alert("Please select an image first.");
            return;
        }
        
        const formData = new FormData();
        formData.append("file", profile); 
    
        // console.log("Uploading Image:", formData);
    
        try {
            const res = await axios.post('http://localhost:4040/upload-image', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            // console.log("Image Upload Response:", res.data);
            window.alert("Image Uploaded Successfully");
        } catch (err) {
            // console.error("Axios Error:", err);
            window.alert(`Upload failed: ${err.message}`);
        }
    };
    
    const getAllData =async ()=>{
        try{
         const data = await axios.get('http://localhost:4040/get-all');
         console.log(data);
        }
        catch(err){
            console.log(err);
        }
        
    }

        const emailInput = (e) => {
            setDeleteUser({ email: e.target.value }); 
        };

    const deleteUserOnEmail = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.delete("http://localhost:4040/delete-user", {
                data: deleteUser, 
            });
    
            if (response.status === 200) {
                window.alert("User Deleted Successfully");
            } else {
                console.log("User does not exist or deletion failed");
                window.alert("User does not exist");
            }
        } catch (err) {
            console.error("Error deleting user:", err);
            window.alert(`Error: ${err.response?.data?.message || "Something went wrong"}`);
        }
    };
    return (
        <div style={{ margin: "10px" }}>
            <h3>Sign Up</h3>
            <form onSubmit={handleSubmit}>
                <input type="text" placeholder='Enter First Name' value={userData.name} onChange={handleChange} name='name' /><br /><br />
                <input type="email" placeholder='Enter Email' value={userData.email} onChange={handleChange} name='email' /><br /><br />
                <input type="text" placeholder='Mobile Number' value={userData.number} onChange={handleChange} name='number' /><br /><br />
                <button type="submit">Sign Up</button>
            </form>

            <br /><br /><br />

            <form onSubmit={uploadImage}>
                <input type="file" accept="image/*" onChange={ImageUpload} />
                <button type="submit">Upload</button>
            </form>
        <br /><br />
            <button onClick={getAllData}>Get All Data in DB</button>
            <br /><br /> <br /><br /> <br /><br />
            <form onSubmit={deleteUserOnEmail}>
                <input type="email" placeholder='Enter Email' value={deleteUser.email} name="email" onChange={emailInput} />
                <button>Delete User</button>
            </form>
        </div>
    );
}

export default Signup;



 

