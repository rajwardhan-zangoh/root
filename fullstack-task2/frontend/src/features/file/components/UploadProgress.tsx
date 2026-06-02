interface UploadProgressProps {
  filename: string
  progress: number
}

const UploadProgress = ({ filename, progress }: UploadProgressProps) => {
  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5">
      <div className="flex items-center justify-between text-sm text-slate-300">
        <span>Uploading {filename}</span>
        <span>{progress}%</span>
      </div>
      <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-800">
        <div className="h-full rounded-full bg-sky-400 transition-all" style={{ width: `${progress}%` }} />
      </div>
    </div>
  )
}

export default UploadProgress
