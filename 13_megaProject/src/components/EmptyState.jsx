import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function EmptyState() {
  const userData = useSelector((state)=>state.auth.userData)
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="mb-4 text-6xl">📝</div>

      <h2 className="text-2xl font-bold text-slate-800">
        No Posts Found
      </h2>

      <p className="mt-2 max-w-md text-slate-500">
        {userData ? "You haven't created any posts yet." : "Login to Create Post"}
      </p>

      <Link
        to={userData?"/createPost":"/login"}
        className="mt-6 rounded-lg bg-blue-600 px-6 py-3 text-white hover:bg-blue-700 transition"
      >
        {userData ? "Create Post":"Login"}
      </Link>
    </div>
  );
}

export default EmptyState;