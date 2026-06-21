import React, { useState } from "react";
import Input from "./Input";
import Button from "./Button";

const RiderProfileCard = () => {
  const [user, setUser] = useState({
    name: "Sarah Miller",
    email: "sarah@example.com",
    phone: "+1 (555) 987-6543",
    profileImage: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80"
  });

  const [isEditing, setIsEditing] = useState(false);
  const [tempImage, setTempImage] = useState(null);

  const handleChange = (field, value) => {
    setUser(prev => ({ ...prev, [field]: value }));
  };

  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setTempImage(URL.createObjectURL(e.target.files[0]));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsEditing(false);
    if (tempImage) {
      setUser(prev => ({ ...prev, profileImage: tempImage }));
      setTempImage(null);
    }
    console.log("Profile updated:", user);
  };

  return (
    <div className="max-w-md mx-auto bg-white rounded-xl shadow-md overflow-hidden">
      {/* Profile Header with Image */}
      <div className="relative bg-gradient-to-r from-blue-500 to-blue-600 h-24">
        <div className="absolute -bottom-12 left-6">
          <div className="relative group">
            <img 
              src={tempImage || user.profileImage} 
              alt="Profile"
              className="w-24 h-24 rounded-full border-4 border-white object-cover shadow-md"
            />
            {isEditing && (
              <div className="absolute inset-0 bg-black bg-opacity-40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <label className="cursor-pointer p-2 bg-white bg-opacity-80 rounded-full">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <input 
                    type="file" 
                    className="hidden" 
                    accept="image/*"
                    onChange={handleImageChange}
                  />
                </label>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Profile Content */}
      <div className="pt-16 px-6 pb-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Rider Profile</h2>
          {!isEditing ? (
            <Button
              onClick={() => setIsEditing(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2"
            >
              Edit Profile
            </Button>
          ) : (
            <div className="flex gap-2">
              <Button
                type="button"
                onClick={() => {
                  setIsEditing(false);
                  setTempImage(null);
                }}
                className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                form="profileForm"
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2"
              >
                Save Changes
              </Button>
            </div>
          )}
        </div>

        <form id="profileForm" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <Input
              label="Full Name"
              value={user.name}
              onChange={(e) => handleChange("name", e.target.value)}
              disabled={!isEditing}
            />

            <Input
              label="Email Address"
              type="email"
              value={user.email}
              onChange={(e) => handleChange("email", e.target.value)}
              disabled={!isEditing}
            />

            <Input
              label="Phone Number"
              type="tel"
              value={user.phone}
              onChange={(e) => handleChange("phone", e.target.value)}
              disabled={!isEditing}
            />
          </div>
        </form>
      </div>
    </div>
  );
};

export default RiderProfileCard;