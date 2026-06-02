import type { FileRecord } from '../../../types'

const FileTypeIcon = ({ mime_type }: Pick<FileRecord, 'mime_type'>) => {
  const icon = mime_type.includes('image')
    ? 'image'
    : mime_type.includes('pdf')
    ? 'picture_as_pdf'
    : mime_type.includes('sheet')
    ? 'grid_on'
    : 'insert_drive_file'

  return (
    <div className="inline-flex h-10 w-10 items-center justify-center rounded-3xl bg-slate-800 text-sky-300">
      <span className="material-symbols-outlined">{icon}</span>
    </div>
  )
}

export default FileTypeIcon
