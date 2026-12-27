import { Skeleton } from "@/components/ui/skeleton";

export default function LoadingTIDCard() {
  return (
    <main className="band-blue pt-9 pb-16 lg:pt-16 lg:pb-[100px]">
      <div className="wrap grid items-center gap-11 lg:grid-cols-[1.25fr_1fr] lg:gap-[60px]">
        <div className="band-black cut grid w-full content-start gap-6 p-6 [--c:64px] sm:p-8 sm:[--c:92px]">
          <div className="flex items-start justify-between gap-5">
            <div>
              <Skeleton className="h-[69px] w-[86px]" />
              <p role="status" className="mt-3.5 text-sm text-text-secondary">Fetching Identity...</p>
            </div>
            <Skeleton className="size-24" />
          </div>
          <div>
            <Skeleton className="mb-3 h-9 w-3/4" />
            <Skeleton className="h-6 w-36" />
          </div>
          <div className="flex flex-wrap gap-8">
            <Skeleton className="h-10 w-32" />
            <Skeleton className="h-10 w-20" />
            <Skeleton className="h-10 w-24" />
          </div>
          <Skeleton className="h-10 w-2/3" />
          <Skeleton className="h-4 w-44" />
        </div>

        <div>
          <Skeleton className="mb-4 h-8 w-72 max-w-full" />
          <Skeleton className="mb-7 h-14 w-full max-w-[35rem]" />
          <Skeleton className="arm w-52 [--arm-h:52px]" />
          <Skeleton className="mt-6 h-11 w-80 max-w-full" />
        </div>
      </div>
    </main>
  );
}
