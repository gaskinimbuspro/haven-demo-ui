'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { getStats, getRequests, Stats, ServiceRequest } from '@/lib/api';
import StatsGrid from '@/components/StatsGrid';
import RequestCard from '@/components/RequestCard';

export default function Dashboard() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [recentRequests, setRecentRequests] = useState<ServiceRequest[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const [statsData, requestsData] = await Promise.all([
          getStats(),
          getRequests({ per_page: 5 }),
        ]);
        setStats(statsData);
        setRecentRequests(requestsData.items.slice(0, 5));
      } catch (err) {
        console.error('Failed to load dashboard data:', err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const defaultStats: Stats = {
    total: 0, open: 0, in_progress: 0, resolved: 0, closed: 0, by_category: {},
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-500 mt-1">Overview of municipal service requests</p>
        </div>
        <Link
          href="/submit"
          className="inline-flex items-center px-4 py-2.5 bg-dutch-orange-500 text-white font-semibold rounded-lg shadow-sm hover:bg-dutch-orange-600 transition-colors"
        >
          <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          New Request
        </Link>
      </div>

      {/* Stats */}
      <StatsGrid stats={stats || defaultStats} loading={loading} />

      {/* Main content grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Requests */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Recent Requests</h2>
            <Link
              href="/requests"
              className="text-sm font-medium text-dutch-blue-500 hover:text-dutch-blue-600"
            >
              View all
            </Link>
          </div>
          {loading ? (
            <div className="space-y-3">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="bg-white rounded-xl border border-gray-200 p-5 animate-pulse">
                  <div className="h-4 w-3/4 bg-gray-200 rounded mb-3" />
                  <div className="h-3 w-full bg-gray-200 rounded mb-2" />
                  <div className="h-3 w-1/2 bg-gray-200 rounded" />
                </div>
              ))}
            </div>
          ) : recentRequests.length === 0 ? (
            <div className="bg-white rounded-xl border border-gray-200 p-8 text-center">
              <p className="text-gray-500">No requests yet.</p>
              <Link href="/submit" className="text-dutch-blue-500 hover:underline text-sm mt-2 inline-block">
                Submit the first request
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {recentRequests.map((req) => (
                <RequestCard key={req.id} request={req} />
              ))}
            </div>
          )}
        </div>

        {/* Category Breakdown */}
        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">By Category</h2>
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            {loading ? (
              <div className="space-y-3">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="animate-pulse">
                    <div className="h-3 w-2/3 bg-gray-200 rounded mb-2" />
                    <div className="h-2 w-full bg-gray-100 rounded-full" />
                  </div>
                ))}
              </div>
            ) : stats && Object.keys(stats.by_category).length > 0 ? (
              <div className="space-y-4">
                {Object.entries(stats.by_category)
                  .sort(([, a], [, b]) => b - a)
                  .map(([category, count]) => (
                    <div key={category}>
                      <div className="flex items-center justify-between text-sm mb-1">
                        <span className="text-gray-700 font-medium">{category}</span>
                        <span className="text-gray-500">{count}</span>
                      </div>
                      <div className="w-full bg-gray-100 rounded-full h-2">
                        <div
                          className="bg-dutch-blue-500 h-2 rounded-full transition-all"
                          style={{ width: `${(count / stats.total) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
              </div>
            ) : (
              <p className="text-gray-500 text-sm">No data available</p>
            )}
          </div>

          {/* Quick links */}
          <div className="mt-6 bg-dutch-blue-50 rounded-xl border border-dutch-blue-200 p-5">
            <h3 className="font-semibold text-dutch-blue-800 mb-3">Quick Actions</h3>
            <div className="space-y-2">
              <Link
                href="/submit"
                className="flex items-center text-sm text-dutch-blue-600 hover:text-dutch-blue-800 transition-colors"
              >
                <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Submit new request
              </Link>
              <Link
                href="/requests?status=open"
                className="flex items-center text-sm text-dutch-blue-600 hover:text-dutch-blue-800 transition-colors"
              >
                <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                View open requests
              </Link>
              <Link
                href="/about"
                className="flex items-center text-sm text-dutch-blue-600 hover:text-dutch-blue-800 transition-colors"
              >
                <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                About this system
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
