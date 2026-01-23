import { InvoiceSkeleton } from '@/app/ui/skeletons';

export default function LatestInvoicesSkeleton() {
  return (
    <div className="flex w-full flex-col md:col-span-4">
      <div className="mb-4 h-10 w-1/3" />
      <div className="flex grow flex-col justify-between rounded-xl bg-gray-50 p-4">
        <div className="bg-white px-6">
          {[...Array(5)].map((_, i) => (
            <InvoiceSkeleton key={i} />
          ))}
        </div>
        <div className="flex items-center pb-2 pt-6">
          <div className="h-5 w-5 mr-2 bg-gray-200 rounded-full" />
          <div className="h-5 w-32 bg-gray-200 rounded-md" />
        </div>
      </div>
    </div>
  );
}
