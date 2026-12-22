import workPreview from '@/assets/portfolio-image.webp'

export function MockupCard({ className = '' }: { className?: string }) {
  return (
    <div className={`relative group ${className}`}>
      <div className="absolute -inset-1 bg-gradient-to-r from-blue-500/40 to-purple-600/40 rounded-2xl blur opacity-20 group-hover:opacity-40 transition-opacity duration-500" />
      <div className="relative bg-[#020617] border border-gray-800 rounded-2xl p-1 shadow-xl shadow-black/20 overflow-hidden">
        <img
          src={workPreview}
          alt="Work preview"
          className="w-full h-auto max-h-[420px] object-contain block mx-auto"
        />
      </div>
      <div className="mt-4 flex items-center gap-3 px-2 py-1.5 rounded-full bg-[#020617] border border-gray-800 shadow-sm shadow-black/20 inline-block">
        <div className="w-8 h-8 rounded-full bg-[#3b82f6]/20 flex items-center justify-center text-[#3b82f6]">
          <span className="text-[10px] font-semibold">OW</span>
        </div>
        <span className="text-xs font-medium text-gray-400">omkar.wadkar</span>
        <span className="text-[10px] font-medium text-gray-500">@omkar-wadkar</span>
      </div>
    </div>
  )
}
