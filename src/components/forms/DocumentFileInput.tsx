'use client'

import { useEffect, useRef, useState, useSyncExternalStore, type ChangeEvent, type ComponentProps } from 'react'

import { Camera, Loader2 } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'
import { documentationFileTooLargeMessages, formatFileSizeInMb, maxDocumentationFileSize } from '@/utils/upload-limits'

type DocumentFileInputProps = Omit<ComponentProps<typeof Input>, 'type'> & {
  maxFileSize?: number
  tooLargeMessage?: string
  takePhotoLabel?: string
  preparingPhotoLabel?: string
}

// Phone photos are often 3–8 MB. Anything larger than this is redrawn at a smaller size so it
// uploads quickly and stays under the upload limits, while staying sharp enough to read.
const photoShrinkThreshold = 1.5 * 1024 * 1024
const maxPhotoDimension = 2400
const photoJpegQuality = 0.85

const acceptsImages = (accept?: string) =>
  !accept || accept.split(',').some(type => type.trim().startsWith('image/') || /\.(jpe?g|png|webp|heic|heif)$/i.test(type.trim()))

const loadImage = (file: File) =>
  new Promise<HTMLImageElement>((resolve, reject) => {
    const url = URL.createObjectURL(file)
    const image = new Image()

    image.onload = () => {
      URL.revokeObjectURL(url)
      resolve(image)
    }

    image.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error('This browser cannot read the photo.'))
    }

    image.src = url
  })

// Returns a smaller JPEG copy of a large photo, or the original file when it is already small,
// is not a photo, or this browser cannot redraw it (for example HEIC outside Safari).
const shrinkPhoto = async (file: File): Promise<File> => {
  if (!file.type.startsWith('image/') || file.type === 'image/gif' || file.size <= photoShrinkThreshold) return file

  try {
    const image = await loadImage(file)
    const scale = Math.min(1, maxPhotoDimension / Math.max(image.naturalWidth, image.naturalHeight))
    const canvas = document.createElement('canvas')

    canvas.width = Math.round(image.naturalWidth * scale)
    canvas.height = Math.round(image.naturalHeight * scale)

    const context = canvas.getContext('2d')

    if (!context) return file

    context.drawImage(image, 0, 0, canvas.width, canvas.height)

    const blob = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, 'image/jpeg', photoJpegQuality))

    if (!blob || blob.size >= file.size) return file

    const baseName = file.name.replace(/\.[^.]+$/, '') || 'photo'

    return new File([blob], `${baseName}.jpg`, { type: 'image/jpeg', lastModified: Date.now() })
  } catch {
    return file
  }
}

const touchPointerQuery = '(pointer: coarse)'

const subscribeToPointerChanges = (onChange: () => void) => {
  const query = window.matchMedia(touchPointerQuery)

  query.addEventListener('change', onChange)

  return () => query.removeEventListener('change', onChange)
}

const getIsTouchDevice = () => window.matchMedia(touchPointerQuery).matches

const setInputFile = (input: HTMLInputElement, file: File) => {
  try {
    const transfer = new DataTransfer()

    transfer.items.add(file)
    input.files = transfer.files

    return true
  } catch {
    return false
  }
}

// File picker for documents. On phones it adds a "Take a photo" button that opens the camera,
// shrinks large photos before upload, and shows a preview of the chosen photo.
// Oversized files are rejected as soon as they are picked: oversized requests never reach
// the server action in production, so the server-side check alone can't show a message.
const DocumentFileInput = ({
  accept,
  className,
  disabled,
  id,
  maxFileSize = maxDocumentationFileSize,
  onChange,
  preparingPhotoLabel = 'Preparing photo…',
  takePhotoLabel = 'Take a photo',
  tooLargeMessage = documentationFileTooLargeMessages.en,
  ...props
}: DocumentFileInputProps) => {
  const inputRef = useRef<HTMLInputElement>(null)
  const cameraInputRef = useRef<HTMLInputElement>(null)
  const [error, setError] = useState('')
  const [isPreparing, setIsPreparing] = useState(false)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const isTouchDevice = useSyncExternalStore(subscribeToPointerChanges, getIsTouchDevice, () => false)
  const showCameraButton = isTouchDevice && acceptsImages(accept)

  useEffect(() => () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl)
  }, [previewUrl])

  // Clear the preview when the surrounding form is reset after a successful upload.
  useEffect(() => {
    const form = inputRef.current?.form

    if (!form) return

    const handleReset = () => {
      setPreviewUrl(null)
      setError('')
    }

    form.addEventListener('reset', handleReset)

    return () => form.removeEventListener('reset', handleReset)
  }, [])

  const showPreview = (file?: File) => {
    setPreviewUrl(file && file.type.startsWith('image/') ? URL.createObjectURL(file) : null)
  }

  const prepareFile = async (input: HTMLInputElement, file: File) => {
    let chosenFile = file

    if (file.type.startsWith('image/') && file.size > photoShrinkThreshold) {
      setIsPreparing(true)

      // Blocks form submission until the smaller copy is in place.
      input.setCustomValidity(preparingPhotoLabel)

      const smallerFile = await shrinkPhoto(file)

      if (smallerFile !== file && setInputFile(input, smallerFile)) chosenFile = smallerFile

      input.setCustomValidity('')
      setIsPreparing(false)
    }

    if (chosenFile.size > maxFileSize) {
      input.value = ''
      setError(`${tooLargeMessage} (${chosenFile.name}: ${formatFileSizeInMb(chosenFile.size)})`)
      showPreview(undefined)

      return
    }

    setError('')
    showPreview(chosenFile)
  }

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const input = event.currentTarget
    const file = input.files?.[0]

    onChange?.(event)

    if (!file) {
      setError('')
      showPreview(undefined)

      return
    }

    void prepareFile(input, file)
  }

  const handleCameraChange = (event: ChangeEvent<HTMLInputElement>) => {
    const photo = event.currentTarget.files?.[0]
    const input = inputRef.current

    event.currentTarget.value = ''

    if (!photo || !input) return

    if (!setInputFile(input, photo)) {
      setError('This browser could not attach the photo. Please use the file picker instead.')

      return
    }

    void prepareFile(input, photo)
  }

  return (
    <>
      <Input
        {...props}
        ref={inputRef}
        id={id}
        type='file'
        accept={accept}
        disabled={disabled}
        onChange={handleChange}
        aria-invalid={error ? true : undefined}
        className={cn(error && 'border-destructive', className)}
      />
      {showCameraButton ? (
        <>
          <input
            ref={cameraInputRef}
            type='file'
            accept='image/*'
            capture='environment'
            className='hidden'
            tabIndex={-1}
            aria-hidden='true'
            onChange={handleCameraChange}
          />
          <Button
            type='button'
            variant='outline'
            className='h-9 w-full text-sm normal-case'
            disabled={disabled || isPreparing}
            onClick={() => cameraInputRef.current?.click()}
          >
            <Camera className='size-4' />
            {takePhotoLabel}
          </Button>
        </>
      ) : null}
      {isPreparing ? (
        <p className='text-muted-foreground inline-flex items-center gap-1.5 text-xs font-semibold'>
          <Loader2 className='size-3.5 animate-spin' />
          {preparingPhotoLabel}
        </p>
      ) : null}
      {previewUrl && !isPreparing ? (
        <img
          src={previewUrl}
          alt='Preview of the chosen photo'
          className='max-h-40 w-auto max-w-full rounded-md border object-contain'
        />
      ) : null}
      {error ? (
        <p role='alert' className='text-destructive text-xs font-semibold break-words'>
          {error}
        </p>
      ) : null}
    </>
  )
}

export default DocumentFileInput
