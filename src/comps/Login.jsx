import React from 'react';
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from "jwt-decode";
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();

const handleSuccess = async (credentialResponse) => {
    // 1. Decode the Google token
    const userObject = jwtDecode(credentialResponse.credential);
    
    try {
      // 2. Send the Google data to your new backend route!
      const response = await fetch("http://localhost:5000/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: userObject.email,
          name: userObject.name,
          googleId: userObject.sub
        })
      });

      const dbUser = await response.json();

      if (response.ok) {
        // 3. Save the actual DATABASE user ID to local storage 
        // (This is much better than the Google ID!)
        localStorage.setItem("userToken", credentialResponse.credential);
        localStorage.setItem("userData", JSON.stringify(dbUser.data)); // Stores your MongoDB user

        alert(`Welcome ${dbUser.data.name}!`);
        navigate('/'); 
      }
    } catch (error) {
      console.error("Login failed to sync with database:", error);
    }
  };

  const handleError = () => {
    console.log('Login Failed');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 pt-20">
      <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-xl border border-gray-100 text-center">
        <div className="bg-[#FFB800] text-black font-bold w-16 h-16 flex items-center justify-center rounded-2xl text-2xl mx-auto mb-4 shadow-sm">
          BC
        </div>
        <h2 className="text-2xl font-black text-[#001D3D] mb-2">Welcome Back</h2>
        <p className="text-gray-500 mb-8">Login to track your project progress</p>

        <div className="flex justify-center">
          <GoogleLogin
            onSuccess={handleSuccess}
            onError={handleError}
            useOneTap
            theme="filled_blue"
            shape="pill"
          />
        </div>

        <p className="mt-8 text-xs text-gray-400">
          By logging in, you agree to BuildCorp's Terms of Service.
        </p>
      </div>
    </div>
  );
};

export default Login;