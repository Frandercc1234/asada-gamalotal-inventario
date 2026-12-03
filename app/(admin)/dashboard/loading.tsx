import { Skeleton } from "@/components/ui/skeleton";
import { Card } from "@/components/ui/card";

export default function Loading() {
  return (
    <div className="space-y-5 lg:space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <Skeleton className="h-7 w-40" />
          <Skeleton className="h-4 w-56" />
        </div>
        <Skeleton className="h-11 w-full rounded-lg sm:w-44" />
      </div>

      <Skeleton className="h-32 w-full rounded-xl" />

      <Card className="grid grid-cols-2 gap-px overflow-hidden bg-border p-0 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="bg-white px-4 py-4 sm:px-5">
            <Skeleton className="h-3 w-24" />
            <Skeleton className="mt-3 h-7 w-20" />
            <Skeleton className="mt-2 h-3 w-28" />
          </div>
        ))}
      </Card>

      <div className="grid gap-5 lg:grid-cols-5 lg:items-start lg:gap-6">
        <Card className="p-0 lg:col-span-2">
          <div className="border-b border-border px-5 py-4">
            <Skeleton className="h-4 w-36" />
          </div>
          <div className="space-y-4 p-5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="h-9 w-full" />
            ))}
          </div>
        </Card>
        <Card className="p-0 lg:order-first lg:col-span-3">
          <div className="border-b border-border px-5 py-4">
            <Skeleton className="h-4 w-48" />
          </div>
          <div className="p-5">
            <Skeleton className="h-48 w-full" />
          </div>
        </Card>
      </div>
    </div>
  );
}
