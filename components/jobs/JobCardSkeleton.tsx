import { Skeleton } from "@/components/ui/skeleton";

export function JobsListSkeleton() {
  return (
    <div className="rows">
      {Array.from({ length: 5 }, (_, i) => (
        <div key={i} className="grid gap-x-8 gap-y-3 py-7 lg:grid-cols-[1.6fr_1fr] lg:items-center">
          <div>
            <Skeleton className="mb-3 h-8 w-3/4 max-w-[380px]" />
            <Skeleton className="h-4 w-48" />
          </div>
          <div>
            <Skeleton className="mb-2.5 h-4 w-44" />
            <Skeleton className="h-3.5 w-24" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function JobDetailSkeleton() {
  return (
    <div className="mx-auto max-w-[760px] px-5 pt-9 pb-20 md:px-6 md:pt-[54px]">
      <Skeleton className="mb-6 h-4 w-36" />
      <Skeleton className="mb-4 h-12 w-4/5" />
      <Skeleton className="h-6 w-1/3" />
      <div className="my-8 grid grid-cols-2 gap-6 border-y border-border-glass py-[22px] sm:grid-cols-4">
        {Array.from({ length: 4 }, (_, i) => (
          <Skeleton key={i} className="h-11 w-full" />
        ))}
      </div>
      <Skeleton className="arm mb-14 w-44 [--arm-h:52px]" />
      <Skeleton className="mb-7 h-8 w-56" />
      <div className="space-y-3">
        <Skeleton className="h-5 w-full" />
        <Skeleton className="h-5 w-full" />
        <Skeleton className="h-5 w-[90%]" />
        <Skeleton className="h-5 w-[85%]" />
      </div>
    </div>
  );
}
