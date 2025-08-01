import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { 
  HeartIcon, 
  CalendarIcon, 
  ClockIcon, 
  CheckCircleIcon,
  ExclamationTriangleIcon,
  ChartBarIcon,
  UserIcon,
  BeakerIcon,
  TrophyIcon,
  BellIcon
} from '@heroicons/react/24/outline';

const DonorDashboard = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');

  // Dummy data for donor dashboard
  const donorStats = {
    totalDonations: 12,
    lastDonation: '2025-01-15',
    nextEligible: '2025-03-15',
    bloodType: 'O+',
    totalLivesSaved: 36,
    loyaltyPoints: 2400,
    rank: 'Gold Donor'
  };

  const recentDonations = [
    {
      id: 1,
      date: '2025-01-15',
      location: 'Central Blood Bank',
      bloodType: 'O+',
      units: 1,
      status: 'completed',
      impact: 'Saved 3 lives'
    },
    {
      id: 2,
      date: '2024-11-20',
      location: 'City Hospital',
      bloodType: 'O+',
      units: 1,
      status: 'completed',
      impact: 'Saved 3 lives'
    },
    {
      id: 3,
      date: '2024-09-10',
      location: 'Community Center',
      bloodType: 'O+',
      units: 1,
      status: 'completed',
      impact: 'Saved 3 lives'
    }
  ];

  const upcomingAppointments = [
    {
      id: 1,
      date: '2025-03-15',
      time: '10:00 AM',
      location: 'Central Blood Bank',
      status: 'confirmed'
    },
    {
      id: 2,
      date: '2025-05-20',
      time: '2:00 PM',
      location: 'City Hospital',
      status: 'pending'
    }
  ];

  const achievements = [
    {
      id: 1,
      title: 'First Donation',
      description: 'Completed your first blood donation',
      icon: HeartIcon,
      earned: '2024-03-15',
      points: 100
    },
    {
      id: 2,
      title: 'Regular Donor',
      description: 'Donated blood 5 times',
      icon: TrophyIcon,
      earned: '2024-09-10',
      points: 500
    },
    {
      id: 3,
      title: 'Lifesaver',
      description: 'Saved 10+ lives through donations',
      icon: CheckCircleIcon,
      earned: '2025-01-15',
      points: 1000
    }
  ];

  const notifications = [
    {
      id: 1,
      type: 'reminder',
      message: 'You are eligible to donate blood again on March 15, 2025',
      time: '2 hours ago',
      read: false
    },
    {
      id: 2,
      type: 'achievement',
      message: 'Congratulations! You earned the "Lifesaver" badge',
      time: '1 day ago',
      read: true
    },
    {
      id: 3,
      type: 'appointment',
      message: 'Your appointment on March 15 has been confirmed',
      time: '2 days ago',
      read: true
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'confirmed':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'pending':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'reminder':
        return <BellIcon className="w-5 h-5 text-blue-600" />;
      case 'achievement':
        return <TrophyIcon className="w-5 h-5 text-yellow-600" />;
      case 'appointment':
        return <CalendarIcon className="w-5 h-5 text-emerald-600" />;
      default:
        return <BellIcon className="w-5 h-5 text-gray-600" />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              Welcome back, {user?.firstName}!
            </h1>
            <p className="text-gray-600 text-lg">
              Your generosity has saved {donorStats.totalLivesSaved} lives so far
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <BellIcon className="w-6 h-6 text-gray-600" />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
            </div>
            <div className="flex items-center space-x-2 bg-blue-50 rounded-xl px-4 py-2">
              <TrophyIcon className="w-5 h-5 text-yellow-600" />
              <span className="text-gray-900 font-semibold">{donorStats.rank}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Total Donations</p>
              <p className="text-3xl font-bold text-gray-900">{donorStats.totalDonations}</p>
            </div>
            <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
              <HeartIcon className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Lives Saved</p>
              <p className="text-3xl font-bold text-gray-900">{donorStats.totalLivesSaved}</p>
            </div>
            <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
              <CheckCircleIcon className="w-6 h-6 text-emerald-600" />
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Loyalty Points</p>
              <p className="text-3xl font-bold text-gray-900">{donorStats.loyaltyPoints}</p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center">
              <TrophyIcon className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Blood Type</p>
              <p className="text-3xl font-bold text-gray-900">{donorStats.bloodType}</p>
            </div>
            <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
              <BeakerIcon className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-8">
          {/* Recent Donations */}
          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Recent Donations</h2>
              <Link to="/donor/history" className="text-blue-600 hover:text-blue-500 text-sm font-medium">
                View All
              </Link>
            </div>
            <div className="space-y-4">
              {recentDonations.map((donation) => (
                <div key={donation.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                      <HeartIcon className="w-5 h-5 text-red-600" />
                    </div>
                    <div>
                      <p className="text-gray-900 font-medium">{donation.location}</p>
                      <p className="text-gray-600 text-sm">{donation.date}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`status-badge ${getStatusColor(donation.status)}`}>
                      {donation.status}
                    </span>
                    <p className="text-gray-600 text-sm mt-1">{donation.impact}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Appointments */}
          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Upcoming Appointments</h2>
              <Link to="/donor/schedule" className="text-blue-600 hover:text-blue-500 text-sm font-medium">
                Schedule New
              </Link>
            </div>
            <div className="space-y-4">
              {upcomingAppointments.map((appointment) => (
                <div key={appointment.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <CalendarIcon className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-gray-900 font-medium">{appointment.location}</p>
                      <p className="text-gray-600 text-sm">{appointment.date} at {appointment.time}</p>
                    </div>
                  </div>
                  <span className={`status-badge ${getStatusColor(appointment.status)}`}>
                    {appointment.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-8">
          {/* Eligibility Status */}
          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Eligibility Status</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Last Donation</span>
                <span className="text-gray-900">{donorStats.lastDonation}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Next Eligible</span>
                <span className="text-emerald-600 font-medium">{donorStats.nextEligible}</span>
              </div>
              <div className="mt-4 p-3 bg-emerald-50 border border-emerald-200 rounded-xl">
                <div className="flex items-center space-x-2">
                  <CheckCircleIcon className="w-5 h-5 text-emerald-600" />
                  <span className="text-emerald-700 text-sm font-medium">Eligible to donate</span>
                </div>
              </div>
            </div>
          </div>

          {/* Achievements */}
          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Achievements</h2>
            <div className="space-y-4">
              {achievements.map((achievement) => (
                <div key={achievement.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-xl">
                  <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                    <achievement.icon className="w-5 h-5 text-yellow-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-900 font-medium text-sm">{achievement.title}</p>
                    <p className="text-gray-600 text-xs">{achievement.description}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-yellow-600 text-sm font-medium">+{achievement.points}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Notifications */}
          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Notifications</h2>
            <div className="space-y-3">
              {notifications.map((notification) => (
                <div key={notification.id} className={`p-3 rounded-xl ${notification.read ? 'bg-gray-50' : 'bg-blue-50 border border-blue-200'}`}>
                  <div className="flex items-start space-x-3">
                    {getNotificationIcon(notification.type)}
                    <div className="flex-1">
                      <p className="text-gray-900 text-sm">{notification.message}</p>
                      <p className="text-gray-600 text-xs mt-1">{notification.time}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-8 bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            to="/donor/schedule"
            className="flex items-center space-x-3 p-4 bg-gradient-to-r from-red-50 to-pink-50 border border-red-200 rounded-xl hover:bg-gradient-to-r hover:from-red-100 hover:to-pink-100 transition-all duration-300"
          >
            <CalendarIcon className="w-6 h-6 text-red-600" />
            <span className="text-gray-900 font-medium">Schedule Donation</span>
          </Link>
          <Link
            to="/donor/history"
            className="flex items-center space-x-3 p-4 bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200 rounded-xl hover:bg-gradient-to-r hover:from-blue-100 hover:to-cyan-100 transition-all duration-300"
          >
            <ChartBarIcon className="w-6 h-6 text-blue-600" />
            <span className="text-gray-900 font-medium">View History</span>
          </Link>
          <Link
            to="/donor/profile"
            className="flex items-center space-x-3 p-4 bg-gradient-to-r from-emerald-50 to-green-50 border border-emerald-200 rounded-xl hover:bg-gradient-to-r hover:from-emerald-100 hover:to-green-100 transition-all duration-300"
          >
            <UserIcon className="w-6 h-6 text-emerald-600" />
            <span className="text-gray-900 font-medium">Update Profile</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default DonorDashboard; 