import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 bg-black text-white" dir="ltr">
      <h2 className="text-4xl font-black text-blue-500 mb-4">404 - Page Not Found</h2>
      <p className="text-gray-400 mb-8 max-w-md">
        Sorry, this page has been removed or is no longer available.
      </p>
      <Link
        href="/en"
        className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold transition-all shadow-lg"
      >
        Back to Home
      </Link>
    </div>
  );
}
