// AdminDashboard.js
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { getAllSubmissions } from '../Database/IndexedDb'; // Adjust the path as needed
import DatePicker from 'react-datepicker';
import { useNavigate } from 'react-router-dom'; // For navigation
import 'react-datepicker/dist/react-datepicker.css';
import { LayoutDashboard, Factory, Users, UserRound, Search } from "lucide-react";
import Select from "react-select";
import CustomButton from '../Components/customButton';
import "../index.css";

const AdminDashboard = () => {
  const [submissions, setSubmissions] = useState([]);
  const [filteredSubmissions, setFilteredSubmissions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDate, setFilterDate] = useState(null);
  const [filterCountry, setFilterCountry] = useState('');
  const [selectedSubmission, setSelectedSubmission] = useState(null);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [countries, setCountries] = useState([]); // State for all countries

  const navigate = useNavigate();

  // Fetch all countries
  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const response = await fetch('https://restcountries.com/v3.1/all');
        if (!response.ok) {
          throw new Error('Failed to fetch countries');
        }
        const data = await response.json();
        const sortedCountries = data
          .sort((a, b) => a.name.common.localeCompare(b.name.common))
          .map(country => ({
            value: country.name.common,
            label: country.name.common
          }));
        // Add "All Countries" option at the beginning
        setCountries([{ value: '', label: 'All Countries' }, ...sortedCountries]);
      } catch (error) {
        console.error('Error fetching countries:', error);
        // Fallback countries
        setCountries([
          { value: '', label: 'All Countries' },
          { value: 'USA', label: 'USA' },
          { value: 'Canada', label: 'Canada' },
          { value: 'UK', label: 'UK' },
          { value: 'Australia', label: 'Australia' }
        ]);
      }
    };

    fetchCountries();
  }, []);

  // Fetch submissions from IndexedDB
  const fetchSubmissions = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getAllSubmissions();
      const updatedData = data.map(sub => ({
        ...sub,
        status: sub.status || 'Not Completed'
      }));
      setSubmissions(updatedData);
      setFilteredSubmissions(updatedData);
    } catch (err) {
      setError('Failed to load submissions: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSubmissions();
  }, []);

  // Handle search and filters
  useEffect(() => {
    let filtered = [...submissions];

    // Search by name
    if (searchTerm) {
      filtered = filtered.filter(sub =>
        `${sub.firstName} ${sub.lastName}`.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by date
    if (filterDate) {
      filtered = filtered.filter(sub =>
        new Date(sub.timestamp).toLocaleDateString() === filterDate.toLocaleDateString()
      );
    }

    // Filter by country
    if (filterCountry) {
      filtered = filtered.filter(sub => sub.country.toLowerCase() === filterCountry.toLowerCase());
    }

    setFilteredSubmissions(filtered);
  }, [searchTerm, filterDate, filterCountry, submissions]);

  // Toggle status
  const toggleStatus = (id) => {
    const updatedSubmissions = submissions.map(sub =>
      sub.id === id
        ? { ...sub, status: sub.status === 'Completed' ? 'Not Completed' : 'Completed' }
        : sub
    );
    setSubmissions(updatedSubmissions);
    setFilteredSubmissions(updatedSubmissions);
  };

  // Delete submission
  const deleteSubmission = (id) => {
    if (window.confirm('Are you sure you want to delete this submission?')) {
      const updatedSubmissions = submissions.filter(sub => sub.id !== id);
      setSubmissions(updatedSubmissions);
      setFilteredSubmissions(updatedSubmissions);
    }
  };

  // Format date
  const formatDate = (isoString) => {
    return new Date(isoString).toLocaleDateString();
  };

  // Handle logout
  const handleLogout = () => {
    setShowLogoutModal(true);
  };

  const confirmLogout = () => {
    setShowLogoutModal(false);
    navigate('/Admin');
  };

  return (
    <div className="min-h-screen bg-primary flex">
      {/* Sidebar */}
      <div className="w-64 bg-white/10 shadow-md">
        <div className="p-4">
          <div className="flex items-center mb-8">
            <img
              src="/public/images/Logo.jpg"
              alt="AI-Solution"
              className="w-12 h-12 mr-3 rounded-full"
            />
            <span className="text-xl font-bold text-primary">AI-Solution</span>
          </div>
          <h2 className="text-lg font-semibold text-primary mb-4">ADMIN PANEL</h2>
          <nav>
            <ul>
              <li className="mb-2">
                <a href="#" className="flex items-center p-2 bg-primary rounded">
                  <LayoutDashboard className="w-5 h-5 mr-2 text-primary icon-primary" />
                  <span className="text-primary">Dashboard</span>
                </a>
              </li>
              <li className="mb-2">
                <a href="#" className="flex items-center p-2">
                  <Factory className="w-5 h-5 mr-2 text-primary icon-primary" />
                  <span className="text-primary">Industries Management</span>
                </a>
              </li>
              <li className="mb-2">
                <a href="#" className="flex items-center p-2">
                  <Users className="w-5 h-5 mr-2 text-primary icon-primary" />
                  <span className="text-primary">Customer Management</span>
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <a href="#" className="flex items-center p-2">
            <UserRound className="w-5 h-5 mr-2 text-primary icon-primary" />
            <span className="text-primary">Admin</span>
          </a>
          <div className="flex items-center">
            <button
              onClick={handleLogout}
              className="text-blue-500 hover:underline text-primary"
            >
              Log out
            </button>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="flex justify-between items-center mb-4">
          {/* Search Box */}
          <div className="relative w-1/3">
            <input
              type="text"
              placeholder="Search by Name"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full p-3 pl-10 border rounded-lg bg-primary border-white/20 text-secondary placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-[#00f2e4]"
            />
            <Search className="w-5 h-6 absolute left-3 top-3 text-secondary icon-primary" />
          </div>

          <div className="flex space-x-4">
            <div className="flex items-center">
              <h3 className='text-primary'>Filters:</h3>
            </div>
            {/* Date Picker */}
            <div className="flex items-center">
              <DatePicker
                selected={filterDate}
                onChange={(date) => setFilterDate(date)}
                placeholderText="Search by Date"
                className="w-full p-3 border rounded-lg bg-primary border-white/20 text-secondary placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-[#00f2e4]"
                dateFormat="MM/dd/yyyy"
              />
            </div>

            {/* Country Filter */}
            <Select
              options={countries}
              value={countries.find(option => option.value === filterCountry)}
              onChange={(selectedOption) => setFilterCountry(selectedOption ? selectedOption.value : "")}
              placeholder="Select Country"
              className="w-48 text-secondary flex items-center"
              styles={{
                control: (provided) => ({
                  ...provided,
                  backgroundColor: "#1a202c", // Replace with the actual color value of bg-primary
                  borderColor: "rgba(255, 255, 255, 0.2)",
                  color: "#00f2e4", // text-secondary
                  padding: "0.5rem",
                  borderRadius: "0.5rem",
                  boxShadow: "none",
                  "&:hover": { borderColor: "#00f2e4" }
                }),
                singleValue: (provided) => ({
                  ...provided,
                  color: "#00f2e4", // text-primary
                }),
                menu: (provided) => ({
                  ...provided,
                  backgroundColor: "#1a202c", // Replace with the actual color value of bg-primary
                }),
                option: (provided, state) => ({
                  ...provided,
                  backgroundColor: state.isSelected ? "#00f2e4" : "#1a202c", // bg-primary for non-selected options
                  color: state.isSelected ? "black" : "#00f2e4", // text-primary
                  "&:hover": {
                    backgroundColor: "#00f2e4",
                    color: "black"
                  }
                })
              }}
            />
          </div>
        </div>

        {/* Customer Inquiries Table */}
        <div className="bg-white/10 p-4 rounded shadow">
          <h2 className="text-lg font-semibold text-primary mb-4">Customer Inquiries</h2>
          {loading && <p className="text-center text-secondary">Loading...</p>}
          {error && <p className="text-red-500 text-center">{error}</p>}
          {!loading && filteredSubmissions.length === 0 && (
            <p className="text-center text-secondary">No submissions found.</p>
          )}
          {!loading && filteredSubmissions.length > 0 && (
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-white/5">
                  <th className="p-2 text-left border-b border-white/20 text-secondary">Name</th>
                  <th className="p-2 text-left border-b border-white/20 text-secondary">Job Title</th>
                  <th className="p-2 text-left border-b border-white/20 text-secondary">Date</th>
                  <th className="p-2 text-left border-b border-white/20 text-secondary">Country</th>
                  <th className="p-2 text-left border-b border-white/20 text-secondary">Status</th>
                  <th className="p-2 text-left border-b border-white/20 text-secondary">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredSubmissions.map(submission => (
                  <tr key={submission.id} className="hover:bg-white/5">
                    <td className="p-2 border-b border-white/10 text-secondary">{`${submission.firstName} ${submission.lastName}`}</td>
                    <td className="p-2 border-b border-white/10 text-secondary">{submission.jobTitle || '-'}</td>
                    <td className="p-2 border-b border-white/10 text-secondary">{formatDate(submission.timestamp)}</td>
                    <td className="p-2 border-b border-white/10 text-secondary">{submission.country || '-'}</td>
                    <td className="p-2 border-b border-white/10">
                      <button
                        onClick={() => toggleStatus(submission.id)}
                        className={`px-2 py-1 rounded text-white ${submission.status === 'Completed' ? 'bg-green-500' : 'bg-red-500'}`}
                      >
                        {submission.status}
                      </button>
                    </td>
                    <td className="p-2 border-b border-white/10">
                      <button
                        onClick={() => setSelectedSubmission(submission)}
                        className="text-blue-500 hover:underline mr-2 text-primary"
                      >
                        View
                      </button>
                      <button
                        onClick={() => deleteSubmission(submission.id)}
                        className="text-red-500 hover:underline text-primary"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Floating View Modal */}
      {selectedSubmission && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white/10 p-6 rounded-lg max-w-lg w-full">
            <h2 className="text-xl font-bold text-primary mb-4">Submission Details</h2>
            <div className="space-y-2 text-secondary">
              <p><strong>Name:</strong> {`${selectedSubmission.firstName} ${selectedSubmission.lastName}`}</p>
              <p><strong>Job Title:</strong> {selectedSubmission.jobTitle || '-'}</p>
              <p><strong>Email:</strong> {selectedSubmission.email}</p>
              <p><strong>Phone:</strong> {selectedSubmission.phone || '-'}</p>
              <p><strong>Company:</strong> {selectedSubmission.companyName || '-'}</p>
              <p><strong>Country:</strong> {selectedSubmission.country || '-'}</p>
              <p><strong>Message:</strong> {selectedSubmission.message}</p>
              <p><strong>Submitted:</strong> {formatDate(selectedSubmission.timestamp)}</p>
              <p><strong>Status:</strong> {selectedSubmission.status}</p>
            </div>
            <CustomButton
              onClick={() => setSelectedSubmission(null)}
              className="mt-4"
            >
              Close
            </CustomButton>
          </div>
        </div>
      )}

      {/* Logout Confirmation Modal */}
      {showLogoutModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white/10 p-6 rounded-lg max-w-sm w-full">
            <h2 className="text-xl font-bold text-primary mb-4">Confirm Logout</h2>
            <p className="text-secondary mb-4">Are you sure you want to log out?</p>
            <div className="flex justify-end space-x-2">
              <button
                onClick={() => setShowLogoutModal(false)}
                className="px-4 py-2 bg-gray/10 text-primary rounded"
              >
                Cancel
              </button>
              <CustomButton
                onClick={confirmLogout}
                className="px-4 py-2"
              >
                Log out
              </CustomButton>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;