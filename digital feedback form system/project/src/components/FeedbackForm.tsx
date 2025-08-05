import React, { useState } from 'react';
import { Star, Send, User, Mail, MessageSquare, ThumbsUp } from 'lucide-react';
import type { Feedback } from '../App';

interface FeedbackFormProps {
  onSubmit: (feedback: Omit<Feedback, 'id' | 'timestamp'>) => void;
}

const FeedbackForm: React.FC<FeedbackFormProps> = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    category: '',
    rating: 0,
    experience: '',
    recommendation: 0,
    comments: '',
    improvements: '',
    contactBack: false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const categories = [
    'Product Quality',
    'Customer Service',
    'Website Experience',
    'Delivery Service',
    'Pricing',
    'General Feedback'
  ];

  const experiences = [
    'Excellent',
    'Very Good',
    'Good',
    'Fair',
    'Poor'
  ];

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.category) {
      newErrors.category = 'Please select a category';
    }

    if (formData.rating === 0) {
      newErrors.rating = 'Please provide a rating';
    }

    if (!formData.experience) {
      newErrors.experience = 'Please select your experience level';
    }

    if (formData.recommendation === 0) {
      newErrors.recommendation = 'Please provide a recommendation rating';
    }

    if (!formData.comments.trim()) {
      newErrors.comments = 'Comments are required';
    } else if (formData.comments.trim().length < 10) {
      newErrors.comments = 'Comments must be at least 10 characters long';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    onSubmit(formData);
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      category: '',
      rating: 0,
      experience: '',
      recommendation: 0,
      comments: '',
      improvements: '',
      contactBack: false,
    });
    
    setIsSubmitting(false);
    setShowSuccess(true);
    
    // Hide success message after 3 seconds
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const renderStarRating = (value: number, onChange: (rating: number) => void, name: string) => (
    <div className="flex items-center space-x-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => onChange(star)}
          className={`transition-colors duration-200 ${
            star <= value ? 'text-yellow-400' : 'text-gray-300'
          } hover:text-yellow-400`}
        >
          <Star className="h-6 w-6 fill-current" />
        </button>
      ))}
      <span className="ml-2 text-sm text-gray-600">
        {value > 0 ? `${value}/5` : 'No rating'}
      </span>
    </div>
  );

  return (
    <div className="max-w-2xl mx-auto">
      {showSuccess && (
        <div className="mb-6 bg-green-50 border border-green-200 rounded-lg p-4 animate-fade-in">
          <div className="flex items-center">
            <ThumbsUp className="h-5 w-5 text-green-600 mr-2" />
            <p className="text-green-800 font-medium">Thank you for your feedback! It has been submitted successfully.</p>
          </div>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-lg p-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Share Your Feedback</h2>
          <p className="text-gray-600">Help us improve by sharing your thoughts and experiences</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Personal Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <User className="inline h-4 w-4 mr-1" />
                Full Name *
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
                  errors.name ? 'border-red-300 bg-red-50' : 'border-gray-300'
                }`}
                placeholder="Enter your full name"
              />
              {errors.name && <p className="text-red-600 text-sm mt-1">{errors.name}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <Mail className="inline h-4 w-4 mr-1" />
                Email Address *
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
                  errors.email ? 'border-red-300 bg-red-50' : 'border-gray-300'
                }`}
                placeholder="Enter your email address"
              />
              {errors.email && <p className="text-red-600 text-sm mt-1">{errors.email}</p>}
            </div>
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Feedback Category *
            </label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ${
                errors.category ? 'border-red-300 bg-red-50' : 'border-gray-300'
              }`}
            >
              <option value="">Select a category</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
            {errors.category && <p className="text-red-600 text-sm mt-1">{errors.category}</p>}
          </div>

          {/* Rating */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Overall Rating *
            </label>
            {renderStarRating(
              formData.rating,
              (rating) => setFormData({ ...formData, rating }),
              'rating'
            )}
            {errors.rating && <p className="text-red-600 text-sm mt-1">{errors.rating}</p>}
          </div>

          {/* Experience */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              How would you describe your experience? *
            </label>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {experiences.map((exp) => (
                <button
                  key={exp}
                  type="button"
                  onClick={() => setFormData({ ...formData, experience: exp })}
                  className={`px-4 py-2 rounded-lg border-2 font-medium transition-all duration-200 ${
                    formData.experience === exp
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  {exp}
                </button>
              ))}
            </div>
            {errors.experience && <p className="text-red-600 text-sm mt-1">{errors.experience}</p>}
          </div>

          {/* Recommendation */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              How likely are you to recommend us? *
            </label>
            {renderStarRating(
              formData.recommendation,
              (rating) => setFormData({ ...formData, recommendation: rating }),
              'recommendation'
            )}
            {errors.recommendation && <p className="text-red-600 text-sm mt-1">{errors.recommendation}</p>}
          </div>

          {/* Comments */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              <MessageSquare className="inline h-4 w-4 mr-1" />
              Comments & Feedback *
            </label>
            <textarea
              value={formData.comments}
              onChange={(e) => setFormData({ ...formData, comments: e.target.value })}
              rows={4}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 resize-none ${
                errors.comments ? 'border-red-300 bg-red-50' : 'border-gray-300'
              }`}
              placeholder="Please share your detailed feedback..."
            />
            <div className="flex justify-between items-center mt-1">
              {errors.comments && <p className="text-red-600 text-sm">{errors.comments}</p>}
              <p className="text-gray-500 text-sm ml-auto">{formData.comments.length}/500</p>
            </div>
          </div>

          {/* Improvements */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Suggestions for Improvement
            </label>
            <textarea
              value={formData.improvements}
              onChange={(e) => setFormData({ ...formData, improvements: e.target.value })}
              rows={3}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 resize-none"
              placeholder="What could we do better? (Optional)"
            />
          </div>

          {/* Contact Back */}
          <div className="flex items-center">
            <input
              type="checkbox"
              id="contactBack"
              checked={formData.contactBack}
              onChange={(e) => setFormData({ ...formData, contactBack: e.target.checked })}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
            <label htmlFor="contactBack" className="ml-2 text-sm text-gray-700">
              I would like to be contacted regarding this feedback
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-full bg-blue-600 text-white py-4 px-6 rounded-lg font-semibold transition-all duration-200 flex items-center justify-center space-x-2 ${
              isSubmitting
                ? 'opacity-75 cursor-not-allowed'
                : 'hover:bg-blue-700 transform hover:scale-[1.02]'
            }`}
          >
            {isSubmitting ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                <span>Submitting...</span>
              </>
            ) : (
              <>
                <Send className="h-5 w-5" />
                <span>Submit Feedback</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default FeedbackForm;