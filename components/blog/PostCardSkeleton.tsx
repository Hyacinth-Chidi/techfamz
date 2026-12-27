import { Skeleton } from "@/components/ui/skeleton";

function PostCardSkeleton() {
  return (
    <div>
      <Skeleton className="cut aspect-video w-full [--c:46px]" />
      <Skeleton className="mt-5 mb-2 h-5 w-full" />
      <Skeleton className="mb-4 h-5 w-3/4" />
      <Skeleton className="h-4 w-32" />
    </div>
  );
}

export function PostsListSkeleton() {
  return (
    <>
      <div className="mb-12 grid gap-5 lg:mb-[70px] lg:grid-cols-[1.5fr_1fr] lg:items-center lg:gap-11">
        <Skeleton className="cut aspect-video w-full [--c:min(80px,14vw)]" />
        <div>
          <Skeleton className="mb-4 h-4 w-32" />
          <Skeleton className="mb-3 h-9 w-full" />
          <Skeleton className="mb-6 h-9 w-[70%]" />
          <Skeleton className="mb-2 h-4 w-full" />
          <Skeleton className="h-4 w-[85%]" />
        </div>
      </div>
      <div className="grid gap-x-8 gap-y-11 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }, (_, i) => (
          <PostCardSkeleton key={i} />
        ))}
      </div>
    </>
  );
}

export function PostDetailSkeleton() {
  return (
    <div className="mx-auto max-w-[760px] px-5 pt-9 pb-20 md:px-6 md:pt-[54px]">
      <Skeleton className="mb-7 h-4 w-56" />
      <Skeleton className="mb-3 h-11 w-full" />
      <Skeleton className="mb-6 h-11 w-[70%]" />
      <Skeleton className="mb-2 h-5 w-full" />
      <Skeleton className="mb-6 h-5 w-[80%]" />
      <Skeleton className="mb-6 h-4 w-48" />
      <div className="mb-9 flex h-[77px] items-center gap-2 border-y border-border-glass">
        {Array.from({ length: 4 }, (_, i) => (
          <Skeleton key={i} className="size-11" />
        ))}
      </div>
      <Skeleton className="cut mb-10 aspect-video w-full [--c:min(80px,14vw)]" />
      <div className="space-y-3">
        <Skeleton className="h-5 w-full" />
        <Skeleton className="h-5 w-full" />
        <Skeleton className="h-5 w-[90%]" />
        <Skeleton className="mt-9! h-7 w-[45%]" />
        <Skeleton className="h-5 w-full" />
        <Skeleton className="h-5 w-[85%]" />
      </div>
    </div>
  );
}
