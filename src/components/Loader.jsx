export default function Loader({ label = 'Loading…' }) {
  return (
    <div className="flex min-h-[50vh] w-full items-center justify-center">
      <div className="flex items-center gap-3 text-white/80">
        <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
        <span className="text-sm">{label}</span>
      </div>
    </div>
  )
}

