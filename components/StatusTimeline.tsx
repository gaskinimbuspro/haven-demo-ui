'use client';

import { StatusUpdate, formatDate } from '@/lib/api';

interface StatusTimelineProps {
  updates: StatusUpdate[];
}

const STATUS_COLORS: Record<string, string> = {
  open: 'bg-blue-500',
  in_progress: 'bg-yellow-500',
  resolved: 'bg-green-500',
  closed: 'bg-gray-500',
};

const STATUS_LABELS: Record<string, string> = {
  open: 'Open',
  in_progress: 'In Progress',
  resolved: 'Resolved',
  closed: 'Closed',
};

export default function StatusTimeline({ updates }: StatusTimelineProps) {
  if (!updates || updates.length === 0) {
    return (
      <p className="text-gray-500 text-sm italic">No status updates yet.</p>
    );
  }

  return (
    <div className="flow-root">
      <ul className="-mb-8">
        {updates.map((update, idx) => (
          <li key={update.id}>
            <div className="relative pb-8">
              {idx !== updates.length - 1 && (
                <span
                  className="absolute top-5 left-4 -ml-px h-full w-0.5 bg-gray-200"
                  aria-hidden="true"
                />
              )}
              <div className="relative flex items-start space-x-3">
                <div className="relative">
                  <div
                    className={`h-8 w-8 rounded-full flex items-center justify-center ring-4 ring-white ${
                      STATUS_COLORS[update.status] || 'bg-gray-400'
                    }`}
                  >
                    {update.status === 'open' && (
                      <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                      </svg>
                    )}
                    {update.status === 'in_progress' && (
                      <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3" />
                      </svg>
                    )}
                    {update.status === 'resolved' && (
                      <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                    {update.status === 'closed' && (
                      <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    )}
                  </div>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold text-gray-900">
                      {STATUS_LABELS[update.status] || update.status}
                    </p>
                    <time className="text-xs text-gray-400">
                      {formatDate(update.created_at)}
                    </time>
                  </div>
                  <p className="mt-1 text-sm text-gray-600">{update.comment}</p>
                  <p className="mt-1 text-xs text-gray-400">by {update.updated_by}</p>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
