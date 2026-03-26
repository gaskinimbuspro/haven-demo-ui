'use client';

import Link from 'next/link';
import { ServiceRequest, formatDateShort } from '@/lib/api';
import StatusBadge, { PriorityBadge } from './StatusBadge';

interface RequestCardProps {
  request: ServiceRequest;
}

export default function RequestCard({ request }: RequestCardProps) {
  return (
    <Link href={`/requests/${request.id}`}>
      <div className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md hover:border-dutch-blue-200 transition-all cursor-pointer">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-mono text-gray-400">#{request.id}</span>
              <StatusBadge status={request.status} size="sm" />
              <PriorityBadge priority={request.priority} size="sm" />
            </div>
            <h3 className="font-semibold text-gray-900 truncate">{request.title}</h3>
            <p className="text-sm text-gray-500 mt-1 line-clamp-2">{request.description}</p>
          </div>
        </div>
        <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100">
          <div className="flex items-center gap-4 text-xs text-gray-500">
            <span className="flex items-center gap-1">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
              </svg>
              {request.category}
            </span>
            <span className="flex items-center gap-1">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {request.location}
            </span>
          </div>
          <span className="text-xs text-gray-400">{formatDateShort(request.created_at)}</span>
        </div>
      </div>
    </Link>
  );
}
