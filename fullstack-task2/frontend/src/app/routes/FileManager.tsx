import { useState } from 'react'
import { useFiles } from '../../features/file/hooks/useFiles'
import { useUploadFile } from '../../features/file/hooks/useUploadFile'
import { useDownloadFile } from '../../features/file/hooks/useDownloadFile'
import { useDeleteFile } from '../../features/file/hooks/useDeleteFile'
import FileDropzone from '../../features/file/components/FileDropzone'
import UploadProgress from '../../features/file/components/UploadProgress'
import FileList from '../../features/file/components/FileList'
import DeleteConfirmDialog from '../../components/ui/DeleteConfirmDialog'
import type { FileRecord } from '../../types'

const FileManager = () => {
  const [uploadProgress, setUploadProgress] = useState<number>(0)
  const [uploadingFile, setUploadingFile] = useState<string>('')
  const [deleteTarget, setDeleteTarget] = useState<FileRecord | null>(null)
  const [searchQuery, setSearchQuery] = useState<string>('')

  const filesQuery = useFiles()
  const downloadMutation = useDownloadFile()
  const deleteMutation = useDeleteFile()
  const uploadMutation = useUploadFile(setUploadProgress)

  const handleFileSelect = (files: File[]) => {
    if (files.length === 0) return
    const file = files[0]
    const formData = new FormData()
    formData.append('file', file)
    setUploadingFile(file.name)
    uploadMutation.mutate(formData, {
      onSuccess: () => {
        setUploadingFile('')
        setUploadProgress(0)
      },
      onError: () => {
        setUploadingFile('')
        setUploadProgress(0)
      },
    })
  }

  const allFiles = filesQuery.data ?? []
  const filteredFiles = searchQuery.trim()
    ? allFiles.filter((f) =>
        f.filename.toLowerCase().includes(searchQuery.trim().toLowerCase())
      )
    : allFiles

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-slate-500">File storage</p>
            <h3 className="text-2xl font-semibold text-white">File manager</h3>
          </div>
          <p className="text-sm text-slate-400">Upload and manage documents, images, and assets from one secure place.</p>
        </div>
        <FileDropzone onFilesSelected={handleFileSelect} />
      </section>

      {uploadingFile ? <UploadProgress filename={uploadingFile} progress={uploadProgress} /> : null}

      <section className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-slate-500">Uploaded files</p>
            <h3 className="text-xl font-semibold text-white">Your files</h3>
          </div>

          <div className="flex items-center gap-3">
            {/* Search bar */}
            <div className="relative">
              <span
                className="material-symbols-outlined pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[18px] text-slate-400"
                style={{ lineHeight: 1 }}
              >
                search
              </span>
              <input
                id="file-search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search files…"
                className="h-10 w-52 rounded-2xl border border-slate-700 bg-slate-800 pl-9 pr-9 text-sm text-white placeholder-slate-500 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
              />
              {searchQuery && (
                <button
                  id="file-search-clear-btn"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-white"
                  title="Clear search"
                >
                  <span className="material-symbols-outlined text-[16px]" style={{ lineHeight: 1 }}>close</span>
                </button>
              )}
            </div>

            <span className="rounded-2xl bg-slate-800 px-4 py-2 text-sm text-slate-400">
              {filteredFiles.length}{searchQuery ? `/${allFiles.length}` : ''} files
            </span>
          </div>
        </div>

        {filesQuery.isPending ? (
          <p className="text-sm text-slate-400">Loading files…</p>
        ) : (
          <FileList
            files={filteredFiles}
            onDownload={(id) => downloadMutation.mutate(id)}
            onDelete={(id) => {
              const file = allFiles.find((item) => item.id === id)
              if (file) setDeleteTarget(file)
            }}
          />
        )}

        {!filesQuery.isPending && searchQuery && filteredFiles.length === 0 && (
          <p className="mt-4 text-center text-sm text-slate-500">
            No files match "<span className="text-slate-300">{searchQuery}</span>"
          </p>
        )}
      </section>

      <DeleteConfirmDialog
        isOpen={Boolean(deleteTarget)}
        itemName={deleteTarget?.filename ?? ''}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) {
            deleteMutation.mutate(deleteTarget.id, {
              onSuccess: () => setDeleteTarget(null),
            })
          }
        }}
        loading={deleteMutation.isPending}
      />
    </div>
  )
}

export default FileManager
