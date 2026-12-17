export default function Loading() {
  return (
    <main className="min-h-screen bg-[#cbcbcc] text-[#1a1a1a] font-sans flex flex-col items-center justify-center px-6">
      
      <span className="inline-block px-3 py-1 text-[10px] font-bold tracking-[0.15em] uppercase text-[#1a1a1a]/60 bg-black/5 rounded mb-6">
        Northern Fishers
      </span>

      <div className="flex items-center gap-3">
        <span className="w-2 h-2 rounded-full bg-orange-500 animate-bounce [animation-delay:-0.3s]" />
        <span className="w-2 h-2 rounded-full bg-orange-500 animate-bounce [animation-delay:-0.15s]" />
        <span className="w-2 h-2 rounded-full bg-orange-500 animate-bounce" />
      </div>

      <p className="mt-6 text-sm text-[#1a1a1a]/60 font-light tracking-wide">
        Loading...
      </p>

    </main>
  )
}