import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50">
      <div className="text-center">
        <h1 className="text-9xl font-bold text-primary-600">404</h1>
        <p className="mt-4 text-3xl font-semibold text-gray-900">Page not found</p>
        <p className="mt-2 text-gray-600">Sorry, we couldn't find the page you're looking for.</p>
        <Link to="/dashboard" className="mt-6 inline-block btn-primary">
          Go back home
        </Link>
      </div>
    </div>
  );
}
