import React from 'react'

function Card1({username, textBtn}) {
    console.log(username);
  return (
     <div className="md:max-w-sm w-full p-6 rounded-xl shadow-xl bg-black border border-zinc-800 hover:border-white transition-all duration-300 group">
  <div className="relative overflow-hidden rounded-lg mb-6">
    {/* Image */}
    <img
      src="https://images.pexels.com/photos/33923864/pexels-photo-33923864.jpeg"
      alt="Featured content"
      className="object-cover object-center w-full h-48 transition-transform duration-300 group-hover:scale-110 mb-4"
    />

    {/* Overlay Content on top of Image */}
    <div className="absolute inset-0 flex flex-col justify-end p-4 bg-gradient-to-t from-black/70 to-transparent">
      <span className="inline-block px-3 py-1 text-xs font-medium tracking-wider uppercase bg-white text-black rounded-full mb-2">
        {textBtn}
      </span>
      <h2 className="text-xl font-bold text-white">
        {username}
      </h2>
    </div>
  </div>

  {/* Description below image */}
  <p className="text-gray-400 text-sm leading-relaxed mb-6">
    Discover cutting-edge design patterns and UI components that elevate
    your digital experiences.
  </p>

  {/* Footer buttons / info */}
  <div className="flex items-center justify-between">
    <button className="px-4 py-2 bg-white hover:bg-gray-200 text-black text-sm rounded-lg transition-colors duration-200">
      Learn More
    </button>
    <div className="flex items-center space-x-1 text-xs text-gray-500">
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
        <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
        <path
          fillRule="evenodd"
          d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z"
          clipRule="evenodd"
        />
      </svg>
      <span>234 views</span>
    </div>
  </div>
</div> 
  )
}

export default Card1
