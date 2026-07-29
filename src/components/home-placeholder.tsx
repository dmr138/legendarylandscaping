export default function HomePlaceholder() {
  return (
     <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
      <h1 className="text-4xl font-extrabold tracking-tight text-gray-950 sm:text-5xl">
        Legendary Landscaping
      </h1>
      <p className="mt-4 text-lg text-gray-600 max-w-xl">
        A premium look is coming soon. We are currently rebuilding our site to better showcase our residential and commercial landscaping services.
      </p>
      <div className="mt-8 flex gap-4">
        <a 
          href="#contact" 
          className="rounded-md bg-green-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-green-500 transition-colors"
        >
          Get an Estimate
        </a>
      </div>
    </div>
  );
}