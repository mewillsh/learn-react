export default function PostSkeleton() {
  return (
    <div className="py-8 animate-pulse">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Image Skeleton */}
        <div className="w-full h-96 bg-gray-300 rounded-xl mb-6"></div>

        {/* Title Skeleton */}
        <div className="h-10 w-3/4 bg-gray-300 rounded mb-6"></div>

        {/* Content Skeleton */}
        <div className="space-y-4">
          <div className="h-4 bg-gray-300 rounded"></div>
          <div className="h-4 bg-gray-300 rounded"></div>
          <div className="h-4 w-11/12 bg-gray-300 rounded"></div>
          <div className="h-4 w-10/12 bg-gray-300 rounded"></div>
          <div className="h-4 w-9/12 bg-gray-300 rounded"></div>
          <div className="h-4 w-full bg-gray-300 rounded"></div>
          <div className="h-4 w-8/12 bg-gray-300 rounded"></div>
        </div>
      </div>
    </div>
  );
}