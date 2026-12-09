import configService from "../appwrite/config/config";
import { Link } from "react-router-dom";

function Card({ title, featuredImage, $id, ref ,...props}) {
  return (
    <Link to={`/post/${$id}`} className="block">
      <div
        ref={ref}
        className="
          overflow-hidden
          rounded-2xl
          bg-white
          shadow-md
          transition-all
          duration-300
          hover:-translate-y-1
          hover:shadow-xl
          border
          border-gray-100
        "
      >
        <div className="h-52 overflow-hidden">
          <img
            src={configService.PreviewPostImage(featuredImage)}
            alt={title}
            className="
              h-full
              w-full
              object-cover
              transition-transform
              duration-500
              hover:scale-105
            "
          />
        </div>

        <div className="p-5">
          <h2 className="text-lg font-semibold text-gray-800 line-clamp-2">
            {title}
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Read more →
          </p>
        </div>
      </div>
    </Link>
  );
}

export { Card };