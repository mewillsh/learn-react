import configService from "../appwrite/config/config";
import { Link } from "react-router-dom";

function Card({ title, featuredImage, slug }) {
  return (
    <Link
      to={`/post/${slug}`}
      className="group block h-full"
    >
      <article
        className="
          h-full
          overflow-hidden
          rounded-2xl
          bg-white
          border
          border-slate-200
          shadow-sm
          hover:shadow-xl
          transition-all
          duration-300
          hover:-translate-y-1
        "
      >
        <div className="h-52 overflow-hidden">
          <img
            src={configService.PreviewPostImage(featuredImage)}
            alt={title}
            className="
              w-full
              h-full
              object-cover
              transition-transform
              duration-500
              group-hover:scale-105
            "
          />
        </div>

        <div className="flex flex-col h-[140px] p-5">
          <h2
            className="
              text-lg
              font-semibold
              text-slate-800
              line-clamp-2
            "
          >
            {title}
          </h2>

          <div className="mt-auto">
            <span
              className="
                text-blue-600
                font-medium
                group-hover:text-blue-700
              "
            >
              Read Article →
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}


export { Card };