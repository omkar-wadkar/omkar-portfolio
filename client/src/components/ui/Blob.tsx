export function Blob({ className = '' }: { className?: string }) {
  return (
    <div
      className={`absolute rounded-full blur-3xl pointer-events-none select-none mix-blend-overlay ${className}`}
      style={{ filter: 'blur(80px)', opacity: '0.35' }}
    >
      <div className="w-96 h-96 rounded-full bg-blue-500/20 animate-pulse" />
    </div>
  )
}

export function GradientMesh({ className = '' }: { className?: string }) {
  return (
    <div
      className={`fixed inset-0 -z-10 overflow-hidden pointer-events-none ${className}`}
    >
      <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-indigo-500/10 blur-[100px]" />
      <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-purple-500/10 blur-[100px]" />
      <div className="absolute bottom-0 left-1/3 w-[600px] h-[300px] rounded-full bg-blue-500/10 blur-[120px]" />
      <div className="absolute bottom-0 right-1/3 w-[600px] h-[300px] rounded-full bg-pink-500/10 blur-[120px]" />
    </div>
  )
}
