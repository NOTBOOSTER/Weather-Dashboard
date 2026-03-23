interface LoadingSkeletonProps {
  count: number;
  className?: string;
}

const LoadingSkeleton = ({
  count,
  className = "min-h-27.5",
}: LoadingSkeletonProps) => {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className={`bg-elevated animate-pulse rounded-2xl ${className}`}
        />
      ))}
    </>
  );
};

export default LoadingSkeleton;
