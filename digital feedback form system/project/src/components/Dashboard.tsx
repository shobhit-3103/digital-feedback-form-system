import React from 'react';
import { TrendingUp, Users, Star, MessageSquare, Download } from 'lucide-react';
import type { Feedback } from '../App';

interface DashboardProps {
  feedbacks: Feedback[];
}

const Dashboard: React.FC<DashboardProps> = ({ feedbacks }) => {
  const totalFeedbacks = feedbacks.length;
  const averageRating = feedbacks.length > 0 
    ? (feedbacks.reduce((sum, f) => sum + f.rating, 0) / feedbacks.length).toFixed(1)
    : '0';

  const categoryData = feedbacks.reduce((acc, feedback) => {
    acc[feedback.category] = (acc[feedback.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const chartData = Object.entries(categoryData).map(([category, count]) => ({
    category,
    count,
  }));

  const ratingDistribution = [1, 2, 3, 4, 5].map(rating => ({
    rating: `${rating} Star`,
    count: feedbacks.filter(f => f.rating === rating).length,
  }));

  const experienceData = ['Excellent', 'Very Good', 'Good', 'Fair', 'Poor'].map(exp => ({
    experience: exp,
    count: feedbacks.filter(f => f.experience === exp).length,
  }));

  const COLORS = ['#3B82F6', '#8B5CF6', '#10B981', '#F59E0B', '#EF4444', '#6B7280'];

  const contactBackCount = feedbacks.filter(f => f.contactBack).length;
  const recommendationAverage = feedbacks.length > 0 
    ? (feedbacks.reduce((sum, f) => sum + f.recommendation, 0) / feedbacks.length).toFixed(1)
    : '0';

  const exportToCSV = () => {
    const headers = ['Name', 'Email', 'Category', 'Rating', 'Experience', 'Recommendation', 'Comments', 'Improvements', 'Contact Back', 'Date'];
    
    const csvContent = [
      headers.join(','),
      ...feedbacks.map(feedback => [
        `"${feedback.name}"`,
        `"${feedback.email}"`,
        `"${feedback.category}"`,
        feedback.rating,
        `"${feedback.experience}"`,
        feedback.recommendation,
        `"${feedback.comments.replace(/"/g, '""')}"`,
        `"${feedback.improvements.replace(/"/g, '""')}"`,
        feedback.contactBack ? 'Yes' : 'No',
        new Date(feedback.timestamp).toLocaleDateString(),
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `feedback-report-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Analytics Dashboard</h2>
        <button
          onClick={exportToCSV}
          className="bg-green-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-green-700 transition-colors duration-200 flex items-center space-x-2"
        >
          <Download className="h-4 w-4" />
          <span>Export CSV</span>
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Feedback</p>
              <p className="text-3xl font-bold text-gray-900">{totalFeedbacks}</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-lg">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Average Rating</p>
              <p className="text-3xl font-bold text-gray-900">{averageRating}</p>
            </div>
            <div className="bg-yellow-100 p-3 rounded-lg">
              <Star className="h-6 w-6 text-yellow-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Recommendation</p>
              <p className="text-3xl font-bold text-gray-900">{recommendationAverage}</p>
            </div>
            <div className="bg-green-100 p-3 rounded-lg">
              <TrendingUp className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Want Contact</p>
              <p className="text-3xl font-bold text-gray-900">{contactBackCount}</p>
            </div>
            <div className="bg-purple-100 p-3 rounded-lg">
              <MessageSquare className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Category Distribution */}
        <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Feedback by Category</h3>
          {chartData.length > 0 ? (
            <div className="space-y-3">
              {chartData.map((item, index) => (
                <div key={item.category} className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700">{item.category}</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-32 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full" 
                        style={{ width: `${(item.count / Math.max(...chartData.map(d => d.count))) * 100}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-semibold text-gray-900 w-8">{item.count}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="h-64 flex items-center justify-center text-gray-500">
              No feedback data available
            </div>
          )}
        </div>

        {/* Rating Distribution */}
        <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Rating Distribution</h3>
          {ratingDistribution.some(r => r.count > 0) ? (
            <div className="space-y-3">
              {ratingDistribution.filter(r => r.count > 0).map((item, index) => {
                const percentage = (item.count / feedbacks.length) * 100;
                return (
                  <div key={item.rating} className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div 
                        className="w-4 h-4 rounded-full" 
                        style={{ backgroundColor: COLORS[index % COLORS.length] }}
                      ></div>
                      <span className="text-sm font-medium text-gray-700">{item.rating}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-24 bg-gray-200 rounded-full h-2">
                        <div 
                          className="h-2 rounded-full" 
                          style={{ 
                            width: `${percentage}%`,
                            backgroundColor: COLORS[index % COLORS.length]
                          }}
                        ></div>
                      </div>
                      <span className="text-sm font-semibold text-gray-900 w-12">{percentage.toFixed(0)}%</span>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="h-64 flex items-center justify-center text-gray-500">
              No rating data available
            </div>
          )}
        </div>

        {/* Experience Distribution */}
        <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Experience Levels</h3>
          {experienceData.some(e => e.count > 0) ? (
            <div className="space-y-3">
              {experienceData.filter(e => e.count > 0).map((item, index) => (
                <div key={item.experience} className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700 w-20">{item.experience}</span>
                  <div className="flex items-center space-x-2 flex-1 ml-4">
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-green-600 h-2 rounded-full" 
                        style={{ width: `${(item.count / Math.max(...experienceData.map(d => d.count))) * 100}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-semibold text-gray-900 w-8">{item.count}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="h-64 flex items-center justify-center text-gray-500">
              No experience data available
            </div>
          )}
        </div>

        {/* Recent Feedback Summary */}
        <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Feedback</h3>
          <div className="space-y-4 max-h-64 overflow-y-auto">
            {feedbacks.slice(-5).reverse().map((feedback) => (
              <div key={feedback.id} className="border-l-4 border-blue-500 pl-4 py-2">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-medium text-gray-900">{feedback.name}</p>
                    <p className="text-sm text-gray-600">{feedback.category}</p>
                    <div className="flex items-center space-x-1 mt-1">
                      {[...Array(feedback.rating)].map((_, i) => (
                        <Star key={i} className="h-3 w-3 text-yellow-400 fill-current" />
                      ))}
                    </div>
                  </div>
                  <span className="text-xs text-gray-500">
                    {new Date(feedback.timestamp).toLocaleDateString()}
                  </span>
                </div>
                <p className="text-sm text-gray-700 mt-2">
                  {feedback.comments}
                </p>
              </div>
            ))}
            {feedbacks.length === 0 && (
              <p className="text-gray-500 text-center py-8">No feedback available yet</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;