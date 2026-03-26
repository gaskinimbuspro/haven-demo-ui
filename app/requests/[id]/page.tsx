'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { getRequest, updateRequest, ServiceRequest, formatDate } from '@/lib/api';
import StatusBadge, { PriorityBadge } from '@/components/StatusBadge';
import StatusTimeline from '@/components/StatusTimeline';

export default function RequestDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = Number(params.id);

  const [request, setRequest] = useState<ServiceRequest | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Update form state
  const [newStatus, setNewStatus] = useState('');
  const [comment, setComment] = useState('');
  const [updating, setUpdating] = useState(false);
  const [updateSuccess, setUpdateSuccess] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const data = await getRequest(id);
        setRequest(data);
        setNewStatus(data.status);
      } catch (err) {
        setError('Request not found');
      } finally {
        setLoading(false);
      }
    }
    if (id) load();
  }, [id]);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) return;
    setUpdating(true);
    setUpdateSuccess(false);
    try {
      const updated = await updateRequest(id, { status: newStatus, comment });
      setRequest(updated);
      setComment('');
      setUpdateSuccess(true);
      setTimeout(() => setUpdateSuccess(false), 3000);
    } catch (err) {
      console.error('Failed to update:', err);
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse">
          <div className="h-6 w-48 bg-gray-200 rounded mb-4" />
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="h-8 w-3/4 bg-gray-200 rounded mb-4" />
            <div className="h-4 w-full bg-gray-200 rounded mb-2" />
            <div className="h-4 w-2/3 bg-gray-200 rounded" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !request) {
    return (
      <div className="text-center py-16">
        <svg className="w-16 h-16 mx-auto text-gray-300 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <h2 className="text-xl font-semibold text-gray-700 mb-2">Request Not Found</h2>
        <p className="text-gray-500 mb-4">The request you&apos;re looking for doesn&apos;t exist.</p>
        <Link href="/requests" className="text-dutch-blue-500 hover:underline font-medium">
          Back to Requests
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <nav className="flex items-center text-sm text-gray-500">
        <Link href="/requests" className="hover:text-dutch-blue-500 transition-colors">
          Requests
        </Link>
        <svg className="w-4 h-4 mx-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
        <span className="text-gray-700 font-medium">#{request.id}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Request details */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-sm font-mono text-gray-400">#{request.id}</span>
                  <StatusBadge status={request.status} />
                  <PriorityBadge priority={request.priority} />
                </div>
                <h1 className="text-xl font-bold text-gray-900">{request.title}</h1>
              </div>
            </div>

            <p className="text-gray-700 leading-relaxed mb-6">{request.description}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-gray-100">
              <div>
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Category</p>
                <p className="text-sm text-gray-900">{request.category}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Location</p>
                <p className="text-sm text-gray-900">{request.location}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Created</p>
                <p className="text-sm text-gray-900">{formatDate(request.created_at)}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Last Updated</p>
                <p className="text-sm text-gray-900">{formatDate(request.updated_at)}</p>
              </div>
            </div>
          </div>

          {/* Status Timeline */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Status History</h2>
            <StatusTimeline updates={request.status_updates || []} />
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Reporter info */}
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">Reporter</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-dutch-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-dutch-blue-600 font-semibold text-sm">
                    {request.reporter_name.split(' ').map(n => n[0]).join('').toUpperCase()}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">{request.reporter_name}</p>
                  <p className="text-xs text-gray-500">{request.reporter_email}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Update form */}
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">Update Status</h3>
            <form onSubmit={handleUpdate} className="space-y-4">
              <div>
                <label htmlFor="new-status" className="block text-xs font-medium text-gray-500 mb-1">
                  New Status
                </label>
                <select
                  id="new-status"
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-dutch-blue-500 focus:ring-2 focus:ring-dutch-blue-500 focus:ring-opacity-20"
                >
                  <option value="open">Open</option>
                  <option value="in_progress">In Progress</option>
                  <option value="resolved">Resolved</option>
                  <option value="closed">Closed</option>
                </select>
              </div>
              <div>
                <label htmlFor="comment" className="block text-xs font-medium text-gray-500 mb-1">
                  Comment
                </label>
                <textarea
                  id="comment"
                  rows={3}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Add a comment about this update..."
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-dutch-blue-500 focus:ring-2 focus:ring-dutch-blue-500 focus:ring-opacity-20"
                />
              </div>
              <button
                type="submit"
                disabled={updating || !comment.trim()}
                className="w-full px-4 py-2 bg-dutch-blue-500 text-white text-sm font-medium rounded-lg hover:bg-dutch-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {updating ? 'Updating...' : 'Update Status'}
              </button>
              {updateSuccess && (
                <p className="text-sm text-green-600 text-center">Status updated successfully!</p>
              )}
            </form>
          </div>

          {/* Back button */}
          <button
            onClick={() => router.back()}
            className="w-full px-4 py-2 border border-gray-300 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors"
          >
            Back
          </button>
        </div>
      </div>
    </div>
  );
}
