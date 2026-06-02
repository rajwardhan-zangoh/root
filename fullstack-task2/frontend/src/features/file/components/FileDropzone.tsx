import { useCallback, useRef, useState, type DragEvent } from 'react'

interface FileDropzoneProps {
  onFilesSelected: (files: File[]) => void
}

const FileDropzone = ({ onFilesSelected }: FileDropzoneProps) => {
  const [highlight, setHighlight] = useState(false)
  const inputRef = useRef<HTMLInputElement | null>(null)

  const handleFiles = useCallback(
    (files: FileList | null) => {
      if (!files) return
      onFilesSelected(Array.from(files))
    },
    [onFilesSelected],
  )

  const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    setHighlight(true)
  }

  const handleDragLeave = () => {
    setHighlight(false)
  }

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    setHighlight(false)
    handleFiles(event.dataTransfer.files)
  }

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`group flex cursor-pointer flex-col items-center justify-center rounded-3xl border-2 border-dashed px-6 py-14 text-center transition ${
        highlight ? 'border-sky-400 bg-slate-900/80' : 'border-slate-800 bg-slate-950/60'
      }`}
      onClick={() => inputRef.current?.click()}
    >
      <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-full bg-slate-800 text-sky-300">
        <span className="material-symbols-outlined text-3xl">cloud_upload</span>
      </div>
      <div>
        <p className="text-lg font-semibold text-white">Drag & drop files here</p>
        <p className="mt-2 text-sm text-slate-400">or click to browse. PDF, JPG, PNG, DOCX up to 10MB.</p>
      </div>
      <input
        ref={inputRef}
        type="file"
        hidden
        onChange={(event) => handleFiles(event.target.files)}
      />
    </div>
  )
}

export default FileDropzone
