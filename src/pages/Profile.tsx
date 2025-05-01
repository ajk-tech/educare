import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProfile } from '../hooks/useProfile';
import { useAuthStore } from '../store/authStore';

const Profile = () => {
  const navigate = useNavigate();
  const { 
    profile, 
    isLoading, 
    isError, 
    error, 
    updateProfile, 
    isUpdating 
  } = useProfile();
  
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    firstName: '',
    lastName: ''
  });
  const [focusedField, setFocusedField] = useState<string | null>(null);

  // Initialize edit form when profile data is loaded
  useEffect(() => {
    if (profile) {
      setEditForm({
        firstName: profile.firstName,
        lastName: profile.lastName
      });
    }
  }, [profile]);

  const handleUpdate = async () => {
    try {
      await updateProfile(editForm);
      setIsEditing(false);
    } catch (err: any) {
      console.error('Failed to update profile:', err);
    }
  };

  const handleBackToHome = () => {
    if (profile?.partOf === 'educareintegratedacademy') {
      navigate('/academy');
    } else {
      navigate('/guidance');
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-50">
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="mt-4 text-indigo-600 font-medium">Loading your profile...</p>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white p-8 rounded-lg shadow-md">
          <h2 className="text-red-600 text-xl font-semibold mb-4">Error Loading Profile</h2>
          <p className="text-gray-600">{(error as Error)?.message || 'Failed to load profile'}</p>
          <button
            onClick={() => navigate('/login')}
            className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
          >
            Return to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          {/* Header */}
          <div className="px-6 py-8 bg-gradient-to-r from-indigo-600 to-purple-600">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-white">My Profile</h2>
              <button
                onClick={handleBackToHome}
                className="px-4 py-2 bg-white text-indigo-600 rounded-lg shadow hover:bg-indigo-50 transition-colors duration-200 flex items-center"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                </svg>
                Back to Home
              </button>
            </div>
            <p className="text-indigo-100 mt-1">Manage your account information</p>
          </div>

          {/* Error message if any */}
          {error && (
            <div className="mx-6 mt-6 p-4 bg-red-50 border-l-4 border-red-500 rounded-md">
              <div className="flex">
                <div className="flex-shrink-0">
                  <svg className="h-5 w-5 text-red-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="ml-3">
                  <p className="text-sm text-red-700">{error as string}</p>
                </div>
              </div>
            </div>
          )}

          {/* Profile content */}
          <div className="px-6 py-8">
            <div className="flex flex-col lg:flex-row gap-8">
              {/* Left column - Avatar and basic info */}
              <div className="lg:w-1/3">
                <div className="flex flex-col items-center">
                  <div className="h-32 w-32 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center ring-4 ring-indigo-100 shadow-lg">
                    <span className="text-3xl font-bold text-white">
                      {profile?.firstName[0]}{profile?.lastName[0]}
                    </span>
                  </div>
                  
                  {!isEditing && (
                    <div className="mt-6 text-center">
                      <h3 className="text-xl font-semibold text-gray-800">
                        {profile?.firstName} {profile?.lastName}
                      </h3>
                      <p className="text-gray-500 mt-1">{profile?.email}</p>
                      <div className="mt-2 inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-indigo-100 text-indigo-800">
                        {profile?.partOf}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Right column - Profile details/form */}
              <div className="lg:w-2/3">
                {isEditing ? (
                  <div className="space-y-6">
                    <h3 className="text-lg font-medium text-gray-900">Edit Profile Information</h3>
                    
                    <div className="relative">
                      <label 
                        className={`absolute left-3 transition-all duration-200 ${
                          focusedField === 'firstName' || editForm.firstName 
                            ? '-top-2 text-xs bg-white px-1 text-indigo-600 font-medium' 
                            : 'top-3 text-gray-500'
                        }`}
                      >
                        First Name
                      </label>
                      <input
                        type="text"
                        value={editForm.firstName}
                        onChange={(e) => setEditForm({ ...editForm, firstName: e.target.value })}
                        onFocus={() => setFocusedField('firstName')}
                        onBlur={() => setFocusedField(null)}
                        className={`mt-1 block w-full px-3 py-3 rounded-lg border ${
                          focusedField === 'firstName' 
                            ? 'border-indigo-500 ring-2 ring-indigo-100' 
                            : 'border-gray-300'
                        } shadow-sm focus:outline-none focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm transition-all duration-200`}
                      />
                    </div>
                    
                    <div className="relative">
                      <label 
                        className={`absolute left-3 transition-all duration-200 ${
                          focusedField === 'lastName' || editForm.lastName 
                            ? '-top-2 text-xs bg-white px-1 text-indigo-600 font-medium' 
                            : 'top-3 text-gray-500'
                        }`}
                      >
                        Last Name
                      </label>
                      <input
                        type="text"
                        value={editForm.lastName}
                        onChange={(e) => setEditForm({ ...editForm, lastName: e.target.value })}
                        onFocus={() => setFocusedField('lastName')}
                        onBlur={() => setFocusedField(null)}
                        className={`mt-1 block w-full px-3 py-3 rounded-lg border ${
                          focusedField === 'lastName' 
                            ? 'border-indigo-500 ring-2 ring-indigo-100' 
                            : 'border-gray-300'
                        } shadow-sm focus:outline-none focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm transition-all duration-200`}
                      />
                    </div>
                    
                    <div className="pt-6 flex justify-end space-x-3">
                      <button
                        onClick={() => {
                          setIsEditing(false);
                          setEditForm({
                            firstName: profile?.firstName || '',
                            lastName: profile?.lastName || ''
                          });
                        }}
                        className="px-5 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-200"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={handleUpdate}
                        className="px-5 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-200"
                      >
                        Save Changes
                      </button>
                    </div>
                  </div>
                ) : (
                  <div>
                    <div className="border-b border-gray-200 pb-5">
                      <h3 className="text-lg font-medium text-gray-900">Profile Information</h3>
                    </div>
                    
                    <dl className="mt-6 grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2">
                      <div className="sm:col-span-1">
                        <dt className="text-sm font-medium text-gray-500">First name</dt>
                        <dd className="mt-1 text-sm text-gray-900">{profile?.firstName}</dd>
                      </div>
                      
                      <div className="sm:col-span-1">
                        <dt className="text-sm font-medium text-gray-500">Last name</dt>
                        <dd className="mt-1 text-sm text-gray-900">{profile?.lastName}</dd>
                      </div>
                      
                      <div className="sm:col-span-1">
                        <dt className="text-sm font-medium text-gray-500">Email address</dt>
                        <dd className="mt-1 text-sm text-gray-900">{profile?.email}</dd>
                      </div>
                      
                      <div className="sm:col-span-1">
                        <dt className="text-sm font-medium text-gray-500">Team</dt>
                        <dd className="mt-1 text-sm text-gray-900">{profile?.partOf}</dd>
                      </div>
                    </dl>
                    
                    <div className="mt-8">
                      <button
                        onClick={() => setIsEditing(true)}
                        className="flex items-center justify-center px-5 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-200"
                      >
                        <svg className="mr-2 h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                        </svg>
                        Edit Profile
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
          
          {/* Footer */}
          <div className="bg-gray-50 px-6 py-4">
            <div className="flex justify-between items-center">
              <div className="text-xs text-gray-500">
                Last updated: {new Date().toLocaleDateString()}
              </div>
              <button
                onClick={handleBackToHome}
                className="text-indigo-600 hover:text-indigo-800 text-sm font-medium flex items-center"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                </svg>
                Back to Home
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
