import { Link } from "react-router-dom"

export default function NotFoun() {
  return (
    <>
        <h1 className="text-4xl font-black text-center text-white">NotFound Page</h1>
        <p className="mt-10 text-center text-white">Back to :  {' '}
            <Link
            className="text-fuchsia-400 "
            to={'/'}
            >Projects</Link>
        </p>
    </>
    
  )
}
