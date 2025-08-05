import React, { useState, useEffect } from 'react';
import { Plus, FileText, BarChart3, Download, Search, Filter, Star, MessageSquare, Users, TrendingUp } from 'lucide-react';
import FeedbackForm from './components/FeedbackForm';
import Dashboard from './components/Dashboard';
import FeedbackList from './components/FeedbackList';

export interface Feedback {
  id: string;
  name: string;
  email: string;
  category: string;
  rating: number;
  experience: string;
  recommendation: number;
  comments: string;
  improvements: string;
  contactBack: boolean;
  timestamp: string;
}

function App() {
  const [activeTab, setActiveTab] = useState<'form' | 'dashboard' | 'list'>('form');
  const [feedbacks, setFeedbacks] = useState<Feedback[]>([]);

  useEffect(() => {
    const storedFeedbacks = localStorage.getItem('feedbacks');
    if (storedFeedbacks) {
      setFeedbacks(JSON.parse(storedFeedbacks));
    }
  }, []);

  const addFeedback = (feedback: Omit<Feedback, 'id' | 'timestamp'>) => {
    const newFeedback: Feedback = {
      ...feedback,
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
    };
    
    const updatedFeedbacks = [...feedbacks, newFeedback];
    setFeedbacks(updatedFeedbacks);
    localStorage.setItem('feedbacks', JSON.stringify(updatedFeedbacks));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-600 p-2 rounded-lg">
                <MessageSquare className="h-6 w-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900">Feedback Management System</h1>
            </div>
            
            <nav className="flex space-x-1">
              <button
                onClick={() => setActiveTab('form')}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 flex items-center space-x-2 ${
                  activeTab === 'form'
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <Plus className="h-4 w-4" />
                <span>New Feedback</span>
              </button>
              
              <button
                onClick={() => setActiveTab('dashboard')}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 flex items-center space-x-2 ${
                  activeTab === 'dashboard'
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <BarChart3 className="h-4 w-4" />
                <span>Analytics</span>
              </button>
              
              <button
                onClick={() => setActiveTab('list')}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 flex items-center space-x-2 ${
                  activeTab === 'list'
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <FileText className="h-4 w-4" />
                <span>All Feedback</span>
              </button>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'form' && (
          <FeedbackForm onSubmit={addFeedback} />
        )}
        
        {activeTab === 'dashboard' && (
          <Dashboard feedbacks={feedbacks} />
        )}
        
        {activeTab === 'list' && (
          <FeedbackList feedbacks={feedbacks} />
        )}
      </main>
    </div>
  );
}

export default App;