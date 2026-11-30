function Logo() {
  return (
    <div className="flex items-center gap-2 select-none">
      <div
        className="
          flex
          h-10
          w-10
          items-center
          justify-center
          rounded-xl
          bg-gradient-to-r
          from-blue-600
          to-indigo-600
          text-lg
          font-bold
          text-white
          shadow-md
        "
      >
        I
      </div>

      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-gray-900">
          InkFlow
        </h1>

        <p className="text-xs text-gray-500 -mt-1">
          Share ideas freely
        </p>
      </div>
    </div>
  );
}

export { Logo };