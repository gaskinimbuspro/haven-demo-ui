'use client';

import { useState } from 'react';
import Link from 'next/link';
import { createRequest, CreateRequestData, ServiceRequest } from '@/lib/api';
import RequestForm from '@/components/RequestForm';

export default function SubmitPage() {
  const [loading, setLoading] = useState(false);
  const [created, setCreated] = useState<ServiceRequest | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (data: CreateRequestData) => {
    setLoading(true);
    setError(null);
    try {
      const result = await createRequest(data);
      setCreated(result);
    } catch (err) {
      setError('Failed to submit request. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (created) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-xl border border-green-200 p-8 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">Request Submitted Successfully!</h2>
          <p className="text-gray-600 mb-6">
            Your service request <span className="font-semibold">#{created.id}</span> has been created.
            We will review it and get back to you shortly.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href={`/requests/${created.id}`}
              className="inline-flex items-center px-5 py-2.5 bg-dutch-blue-500 text-white font-medium rounded-lg hover:bg-dutch-blue-600 transition-colors"
            >
              View Request #{created.id}
            </Link>
            <button
              onClick={() => setCreated(null)}
              className="inline-flex items-center px-5 py-2.5 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
            >
              Submit Another
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Submit a Service Request</h1>
        <p className="text-gray-500 mt-1">
          Report an issue or request a municipal service. All fields marked with * are required.
        </p>
      </div>

      {error && (
        <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-sm text-red-700">{error}</p>
        </div>
      )}

      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <RequestForm onSubmit={handleSubmit} loading={loading} />
      </div>
    </div>
  );
}
