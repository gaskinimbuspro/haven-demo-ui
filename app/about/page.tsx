'use client';

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">About the Municipal Service Tracker</h1>
        <p className="text-gray-500 mt-1">How this system helps serve our community</p>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-8 space-y-6">
        <section>
          <h2 className="text-lg font-semibold text-dutch-blue-800 mb-3">What is this system?</h2>
          <p className="text-gray-700 leading-relaxed">
            The Municipal Service Request Tracker is a digital platform that enables citizens to report
            issues, request services, and track the progress of their submissions. From broken streetlights
            to overflowing waste containers, this system ensures every request is logged, tracked, and
            resolved efficiently.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-dutch-blue-800 mb-3">How does it work?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-dutch-blue-50 rounded-lg p-4 text-center">
              <div className="w-12 h-12 bg-dutch-blue-500 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-white font-bold text-lg">1</span>
              </div>
              <h3 className="font-semibold text-dutch-blue-800 text-sm mb-1">Submit</h3>
              <p className="text-xs text-gray-600">
                Report an issue with details about what happened and where.
              </p>
            </div>
            <div className="bg-dutch-orange-50 rounded-lg p-4 text-center">
              <div className="w-12 h-12 bg-dutch-orange-500 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-white font-bold text-lg">2</span>
              </div>
              <h3 className="font-semibold text-dutch-orange-800 text-sm mb-1">Track</h3>
              <p className="text-xs text-gray-600">
                Follow the progress of your request through status updates.
              </p>
            </div>
            <div className="bg-green-50 rounded-lg p-4 text-center">
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-white font-bold text-lg">3</span>
              </div>
              <h3 className="font-semibold text-green-800 text-sm mb-1">Resolved</h3>
              <p className="text-xs text-gray-600">
                Get notified when your request has been resolved by our team.
              </p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-dutch-blue-800 mb-3">Categories</h2>
          <p className="text-gray-700 mb-3">You can report issues across multiple categories:</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {[
              'Infrastructure',
              'Roads',
              'Waste',
              'Public Order',
              'Green Spaces',
              'Parks & Recreation',
              'Water Management',
              'Housing',
              'Other',
            ].map((cat) => (
              <div
                key={cat}
                className="flex items-center gap-2 text-sm text-gray-700 bg-gray-50 rounded-lg px-3 py-2"
              >
                <div className="w-2 h-2 bg-dutch-blue-500 rounded-full" />
                {cat}
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-dutch-blue-800 mb-3">Technology</h2>
          <p className="text-gray-700 leading-relaxed">
            This application is deployed on the <strong>Haven Platform</strong> -- a self-service DevOps
            platform built for Dutch municipalities. Haven provides EU-compliant Kubernetes infrastructure
            with automated builds, deployments, and monitoring.
          </p>
          <div className="mt-4 bg-gray-50 rounded-lg p-4">
            <h4 className="text-sm font-semibold text-gray-700 mb-2">Built with:</h4>
            <div className="flex flex-wrap gap-2">
              {['Next.js 14', 'TypeScript', 'Tailwind CSS', 'FastAPI', 'PostgreSQL'].map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 bg-white border border-gray-200 rounded-full text-xs font-medium text-gray-600"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-gray-200 pt-6">
          <h2 className="text-lg font-semibold text-dutch-blue-800 mb-3">Contact</h2>
          <p className="text-gray-700 leading-relaxed">
            For questions about the platform or this service, please contact your gemeente&apos;s
            IT department. For urgent municipal issues that require immediate attention (gas leaks,
            water main breaks, etc.), please call the emergency number directly.
          </p>
        </section>
      </div>
    </div>
  );
}
