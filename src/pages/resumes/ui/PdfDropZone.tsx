import { type DragEvent, useState } from 'react'
import { MAX_RESUMES } from '@/entities/resume'
import { UploadIcon } from '@/shared/ui/icons'
import { useResumeUpload } from '../model/useResumeUpload'
import styles from './PdfDropZone.module.scss'
import { ZoneText } from './ZoneText'

export const PdfDropZone = ({ isLimitReached }: { isLimitReached: boolean }) => {
  const { upload, isParsing, isSaving, error } = useResumeUpload()
  const [isDragOver, setIsDragOver] = useState(false)

  const isBusy = isParsing || isSaving
  const isDisabled = isLimitReached || isBusy

  const handleFile = (file: File | undefined) => {
    if (file && !isDisabled) {
      upload(file)
    }
  }

  const handleDragOver = (event: DragEvent) => {
    event.preventDefault()
    if (!isDisabled) {
      setIsDragOver(true)
    }
  }

  const handleDrop = (event: DragEvent) => {
    event.preventDefault()
    setIsDragOver(false)
    handleFile(event.dataTransfer.files[0])
  }

  return (
    <div className={styles.wrapper}>
      <label
        className={styles.zone}
        data-drag-over={isDragOver || undefined}
        aria-disabled={isDisabled}
        onDragOver={handleDragOver}
        onDragLeave={() => setIsDragOver(false)}
        onDrop={handleDrop}
      >
        <input
          type="file"
          accept="application/pdf"
          className={styles.input}
          disabled={isDisabled}
          onChange={(event) => {
            handleFile(event.target.files?.[0])
            event.target.value = ''
          }}
        />
        <UploadIcon className={styles.icon} />

        {isLimitReached && (
          <ZoneText
            title={`Уже ${MAX_RESUMES} резюме — это максимум`}
            hint="Удалите одно, чтобы добавить новое."
          />
        )}

        {!isLimitReached && isParsing && (
          <ZoneText title="Читаем файл…" hint="Это займёт несколько секунд." />
        )}

        {!isLimitReached && isSaving && (
          <ZoneText title="Сохраняем резюме…" hint="Сейчас оно появится в списке." />
        )}

        {!isLimitReached && !isBusy && (
          <ZoneText
            title={
              <>
                <span className="desktop-only">Перетащите PDF с резюме или выберите файл</span>
                <span className="mobile-only">Загрузить PDF</span>
              </>
            }
            hint={
              <>
                <span className="desktop-only">
                  Распознаем файл и добавим резюме в список. Поправить его можно через
                  «Редактировать».
                </span>
                <span className="mobile-only">Добавим резюме в список, потом можно поправить</span>
              </>
            }
          />
        )}
      </label>

      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
