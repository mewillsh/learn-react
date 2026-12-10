function HomeSkeleton() {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8 animate-pulse">
      {/* Hero Section */}
      <div className="h-10 w-64 bg-gray-300 rounded mb-4"></div>
      <div className="h-4 w-96 bg-gray-200 rounded mb-8"></div>

      {/* Posts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, index) => (
          <div
            key={index}
            className="border rounded-xl p-4 shadow"
          >
            <div className="h-48 bg-gray-300 rounded-lg mb-4"></div>

            <div className="h-6 bg-gray-300 rounded mb-2"></div>

            <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>

            <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>

            <div className="h-10 bg-gray-300 rounded"></div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default HomeSkeleton;