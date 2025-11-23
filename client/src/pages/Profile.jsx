import React, { useState, useEffect } from 'react'
import axios from 'axios'

function Profile() {
  const [profile, setProfile] = useState(null)
  const [name, setName] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(null)

  useEffect(() => {
    fetchProfile()
  }, [])

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem('token')
      const response = await axios.get('/api/user/profile', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
      setProfile(response.data.user)
      setName(response.data.user.name)
    } catch (err) {
      setError('Failed to load profile')
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError(null)
    setSuccess(null)

    try {
      const token = localStorage.getItem('token')
      const response = await axios.put(
        '/api/user/profile',
        { name },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )
      setProfile(response.data.user)
      setSuccess('Profile updated successfully!')
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to update profile')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-truth-200 border-t-truth-600 rounded-full spinner mx-auto mb-4"></div>
          <p className="text-gray-600 font-semibold">Loading profile...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-truth-900 mb-2">User Profile</h1>
        <p className="text-gray-600">Manage your account information</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Profile Information */}
        <div className="bg-white p-8 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold text-truth-900 mb-6">Account Information</h2>

          {error && (
            <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded mb-6">
              <p className="text-red-700">{error}</p>
            </div>
          )}

          {success && (
            <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded mb-6">
              <p className="text-green-700">{success}</p>
            </div>
          )}

          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                Full Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-truth-600"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                Email
              </label>
              <input
                type="email"
                value={profile?.email || ''}
                disabled
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg bg-gray-100 cursor-not-allowed"
              />
              <p className="text-xs text-gray-500 mt-1">Email cannot be changed</p>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                Member Since
              </label>
              <input
                type="text"
                value={new Date(profile?.created_at).toLocaleDateString()}
                disabled
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg bg-gray-100 cursor-not-allowed"
              />
            </div>

            <button
              type="submit"
              disabled={saving}
              className="w-full bg-truth-600 hover:bg-truth-700 disabled:bg-gray-400 text-white font-bold py-2 rounded-lg transition"
            >
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </form>
        </div>

        {/* Statistics */}
        <div className="space-y-6">
          <div className="bg-white p-8 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold text-truth-900 mb-6">Statistics</h2>

            <div className="space-y-4">
              <div className="flex justify-between items-center p-4 bg-truth-50 rounded-lg">
                <span className="text-gray-700 font-semibold">Total Analyses</span>
                <span className="text-2xl font-bold text-truth-600">
                  {profile?.statistics?.total_analyses || 0}
                </span>
              </div>

              <div className="flex justify-between items-center p-4 bg-truth-50 rounded-lg">
                <span className="text-gray-700 font-semibold">Average Truth Score</span>
                <span className="text-2xl font-bold text-truth-600">
                  {profile?.statistics?.average_truth_score || 0}/100
                </span>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold text-truth-900 mb-4">About Truth Score Checker</h2>
            <p className="text-gray-600 text-sm leading-relaxed">
              Truth Score Checker is a constitutional instrument for AI integrity. 
              We help researchers, academics, and professionals detect AI-generated 
              hallucinations and verify the truthfulness of machine-generated text.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile
