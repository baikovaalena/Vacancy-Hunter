import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { createResume, MAX_PDF_SIZE_MB, parseResumePdf, resumesQuery } from '@/entities/resume'
import { getParseErrorMessage, TOO_LARGE_MESSAGE } from './uploadErrors'

export const useResumeUpload = () => {
  const queryClient = useQueryClient()
  const [fileError, setFileError] = useState<string | null>(null)

  const saving = useMutation({
    mutationFn: createResume,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: resumesQuery.queryKey }),
  })

  const parsing = useMutation({
    mutationFn: parseResumePdf,
    onSuccess: (draft) => saving.mutate(draft),
  })

  const upload = (file: File) => {
    if (file.type !== 'application/pdf') {
      setFileError('Нужен файл в формате PDF.')
      return
    }

    if (file.size > MAX_PDF_SIZE_MB * 1024 * 1024) {
      setFileError(TOO_LARGE_MESSAGE)
      return
    }

    setFileError(null)
    saving.reset()
    parsing.mutate(file)
  }

  let error = fileError
  if (!error && parsing.error) {
    error = getParseErrorMessage(parsing.error)
  }
  if (!error && saving.error) {
    error =
      'Файл распознали, но сохранить резюме не получилось. Попробуйте ещё раз или заполните вручную.'
  }

  return {
    upload,
    isParsing: parsing.isPending,
    isSaving: saving.isPending,
    error,
  }
}
