import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div className="pt-36 pb-24 px-4 text-center max-w-xl mx-auto flex flex-col items-center">
      <div className="font-heading font-extrabold text-7xl text-[#0B6BCB] mb-4">404</div>
      <h1 className="font-heading font-extrabold text-3xl text-[#0C2233] mb-4">
        Page not found
      </h1>
      <p className="text-base text-slate-600 font-medium mb-8">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        to="/"
        className="bg-[#0B6BCB] text-white font-semibold text-sm px-7 py-3 rounded-full hover:bg-[#0957a5] transition-colors shadow-md"
      >
        Return to Home
      </Link>
    </div>
  )
}
