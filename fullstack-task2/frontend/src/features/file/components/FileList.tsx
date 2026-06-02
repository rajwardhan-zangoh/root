import type { FileRecord } from '../../../types'
import FileRow from './FileRow'

interface FileListProps {
  files: FileRecord[]
  onDownload: (id: string) => void
  onDelete: (id: string) => void
}

const FileList = ({ files, onDownload, onDelete }: FileListProps) => {
  if (files.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-slate-800 bg-slate-900 p-8 text-center text-slate-400">
        No files uploaded yet.
      </div>
    )
  }

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900">
      <table className="w-full border-collapse text-left">
        <thead className="bg-slate-950/80 text-slate-500">
          <tr>
            <th className="px-4 py-4 text-sm font-medium">File name</th>
            <th className="px-4 py-4 text-sm font-medium">Size</th>
            <th className="px-4 py-4 text-sm font-medium">Uploaded</th>
            <th className="px-4 py-4 text-sm font-medium text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {files.map((file) => (
            <FileRow
              key={file.id}
              file={file}
              onDownload={() => onDownload(file.id)}
              onDelete={() => onDelete(file.id)}
            />
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default FileList
