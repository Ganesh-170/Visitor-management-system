import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { addVisitor } from '../lib/supabase';
import { sendRouteMapEmail } from '../lib/emailService';
import { ToastContainer, toast } from 'react-toastify';
import WebcamCapture from './WebcamCapture';
import 'react-toastify/dist/ReactToastify.css';

interface AddVisitorFormProps {
  onSuccess?: () => void;
  onCancel?: () => void;
}

interface VisitorFormData {
  name: string;
  email: string;
  phone: string;
  purpose: string;
  host: string;
  hostDepartment: string;
  photo?: string;
}

const AddVisitorForm: React.FC<AddVisitorFormProps> = ({ onSuccess, onCancel }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [photo, setPhoto] = useState<string>('');
  const { register, handleSubmit, formState: { errors }, reset } = useForm<VisitorFormData>();

  const handlePhotoCapture = (photoUrl: string) => {
    setPhoto(photoUrl);
  };

  const onSubmit = async (data: VisitorFormData) => {
    if (!photo) {
      toast.error('Please capture a visitor photo');
      return;
    }

    setIsSubmitting(true);
    try {
      const visitorData = {
        ...data,
        photo
      };

      const { error } = await addVisitor(visitorData);

      if (error) {
        toast.error(`Error adding visitor: ${error.message}`);
      } else {
        // Send route map email
        await sendRouteMapEmail(visitorData, data.hostDepartment);
        
        toast.success('Visitor added successfully! Route map has been sent via email.');
        reset();
        setPhoto('');
        if (onSuccess) onSuccess();
      }
    } catch (err) {
      toast.error('An unexpected error occurred');
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <ToastContainer position="top-right" autoClose={3000} />
      <h2 className="text-xl font-semibold text-gray-800 mb-6">Add New Visitor</h2>
      
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
              Full Name
            </label>
            <input
              id="name"
              type="text"
              {...register('name', { required: 'Name is required' })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              placeholder="John Doe"
            />
            {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>}
          </div>
          
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              {...register('email', { 
                required: 'Email is required',
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: 'Invalid email address'
                }
              })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              placeholder="john@example.com"
            />
            {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>}
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
              Phone Number
            </label>
            <input
              id="phone"
              type="tel"
              {...register('phone', { 
                required: 'Phone number is required',
                pattern: {
                  value: /^[0-9]{10}$/,
                  message: 'Please enter a valid 10-digit phone number'
                }
              })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              placeholder="9876543210"
            />
            {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone.message}</p>}
          </div>
          
          <div>
            <label htmlFor="purpose" className="block text-sm font-medium text-gray-700 mb-1">
              Purpose of Visit
            </label>
            <select
              id="purpose"
              {...register('purpose', { required: 'Purpose is required' })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">Select purpose</option>
              <option value="Parent Meeting">Parent Meeting</option>
              <option value="Guest Lecture">Guest Lecture</option>
              <option value="Vendor Meeting">Vendor Meeting</option>
              <option value="Admission Inquiry">Admission Inquiry</option>
              <option value="Research Collaboration">Research Collaboration</option>
              <option value="Campus Tour">Campus Tour</option>
              <option value="Other">Other</option>
            </select>
            {errors.purpose && <p className="mt-1 text-sm text-red-600">{errors.purpose.message}</p>}
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="host" className="block text-sm font-medium text-gray-700 mb-1">
              Host / Person to Visit
            </label>
            <input
              id="host"
              type="text"
              {...register('host', { required: 'Host is required' })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              placeholder="Dr. Priya Patel"
            />
            {errors.host && <p className="mt-1 text-sm text-red-600">{errors.host.message}</p>}
          </div>

          <div>
            <label htmlFor="hostDepartment" className="block text-sm font-medium text-gray-700 mb-1">
              Host Department
            </label>
            <select
              id="hostDepartment"
              {...register('hostDepartment', { required: 'Host department is required' })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">Select department</option>
              <option value="Engineering">Engineering</option>
              <option value="Management">Management</option>
              <option value="Research">Research</option>
            </select>
            {errors.hostDepartment && <p className="mt-1 text-sm text-red-600">{errors.hostDepartment.message}</p>}
          </div>
        </div>

        <div className="space-y-4">
          <label className="block text-sm font-medium text-gray-700">
            Visitor Photo
          </label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <WebcamCapture onPhotoCapture={handlePhotoCapture} />
            </div>
            {photo && (
              <div className="flex items-center justify-center">
                <img 
                  src={photo} 
                  alt="Captured visitor photo" 
                  className="max-w-full h-auto rounded-lg"
                />
              </div>
            )}
          </div>
        </div>
        
        <div className="flex justify-end space-x-3 mt-6">
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
            >
              Cancel
            </button>
          )}
          <button
            type="submit"
            disabled={isSubmitting}
            className={`px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 ${
              isSubmitting ? 'opacity-70 cursor-not-allowed' : ''
            }`}
          >
            {isSubmitting ? 'Adding...' : 'Add Visitor'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddVisitorForm;