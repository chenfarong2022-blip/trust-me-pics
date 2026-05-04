'use client';

import { useState, useRef, useEffect } from 'react';

interface ImageUploaderProps {
  onImagesUploaded: (images: string[]) => void;
  requiredCount: number;
  currentImages: string[];
}

export default function ImageUploader({ onImagesUploaded, requiredCount, currentImages }: ImageUploaderProps) {
  const [images, setImages] = useState<string[]>(() => {
    // Initialize with currentImages, padding to requiredCount if needed
    const result = [...currentImages];
    while (result.length < requiredCount) {
      result.push('');
    }
    return result;
  });
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState<{ type: 'info' | 'error' | 'success'; text: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Sync with currentImages prop when it changes externally
  useEffect(() => {
    setImages(prev => {
      const result = [...(currentImages || [])];
      while (result.length < requiredCount) {
        result.push('');
      }
      return result;
    });
  }, [currentImages, requiredCount]);

  // Sync with requiredCount when it changes
  useEffect(() => {
    setImages(prev => {
      if (prev.length === requiredCount) return prev;
      const result = [...prev];
      while (result.length < requiredCount) {
        result.push('');
      }
      // If shortened, truncate
      return result.slice(0, requiredCount);
    });
  }, [requiredCount]);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    // Check if too many files selected
    if (files.length > requiredCount) {
      setMessage({
        type: 'error',
        text: `最多只能上传 ${requiredCount} 张图片，已忽略多余的 ${files.length - requiredCount} 张 / Max ${requiredCount} images allowed, ${files.length - requiredCount} extra files ignored`
      });
    }

    setUploading(true);
    setMessage(null);

    try {
      const maxToProcess = Math.min(files.length, requiredCount);
      const newImages = [...images]; // Start with current images

      for (let i = 0; i < maxToProcess; i++) {
        const file = files[i];
        const base64 = await resizeAndConvertToBase64(file);
        
        // Find the first empty slot to fill, or overwrite slot i
        let placed = false;
        for (let j = 0; j < newImages.length; j++) {
          if (!newImages[j]) {
            newImages[j] = base64;
            placed = true;
            break;
          }
        }
        if (!placed && newImages.length < requiredCount) {
          newImages.push(base64);
        } else if (!placed) {
          // All slots full, overwrite
          newImages[i] = base64;
        }
      }

      // Trim to requiredCount
      const trimmed = newImages.slice(0, requiredCount);
      
      // Fill remaining empty slots
      while (trimmed.length < requiredCount) {
        trimmed.push('');
      }

      setImages(trimmed);
      onImagesUploaded(trimmed);
      
      const uploadedCount = trimmed.filter(Boolean).length;
      setMessage({
        type: 'success',
        text: `已上传 ${uploadedCount}/${requiredCount} 张图片 / Uploaded ${uploadedCount}/${requiredCount} images`
      });
    } catch (err) {
      console.error('Failed to process images:', err);
      setMessage({ type: 'error', text: '图片处理失败 / Image processing failed' });
    } finally {
      setUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const resizeAndConvertToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          const maxWidth = 800;
          const maxHeight = 800;
          let width = img.width;
          let height = img.height;

          if (width > maxWidth || height > maxHeight) {
            const ratio = Math.min(maxWidth / width, maxHeight / height);
            width = Math.round(width * ratio);
            height = Math.round(height * ratio);
          }

          // For small images (under 50KB as base64), don't resize
          const base64Size = (e.target?.result as string)?.length || 0;
          if (base64Size < 50000) {
            resolve(e.target?.result as string);
            return;
          }

          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            reject(new Error('Failed to get canvas context'));
            return;
          }
          ctx.drawImage(img, 0, 0, width, height);
          const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
          resolve(dataUrl);
        };
        img.onerror = () => reject(new Error('Failed to load image'));
        img.src = e.target?.result as string;
      };
      reader.onerror = () => reject(new Error('Failed to read file'));
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (index: number) => {
    const newImages = [...images];
    newImages[index] = '';
    setImages(newImages);
    onImagesUploaded(newImages);
    setMessage(null);
  };

  const uploadedCount = images.filter(Boolean).length;
  const isComplete = uploadedCount === requiredCount;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <label className="block text-sm font-medium text-gray-700">
          上传图片作为真答案 / Upload Images as Real Answers
          {requiredCount > 1 && (
            <span className="text-xs text-gray-500 ml-2">
              （需要 {requiredCount} 张 / Need {requiredCount} images）
            </span>
          )}
        </label>
        <span className={`text-sm font-medium ${isComplete ? 'text-green-600' : 'text-gray-500'}`}>
          {uploadedCount} / {requiredCount}
          {isComplete && ' ✓'}
        </span>
      </div>

      {/* Progress bar */}
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className={`h-2 rounded-full transition-all duration-300 ${isComplete ? 'bg-green-500' : 'bg-purple-500'}`}
          style={{ width: `${(uploadedCount / requiredCount) * 100}%` }}
        ></div>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        multiple
        onChange={handleFileSelect}
        disabled={uploading}
        className="hidden"
        id="image-upload"
      />

      <label
        htmlFor="image-upload"
        className={`flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-xl cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors ${
          uploading ? 'opacity-50 cursor-not-allowed' : ''
        } ${isComplete ? 'border-green-300 bg-green-50 hover:bg-green-100' : 'border-gray-300'}`}
      >
        <div className="flex flex-col items-center justify-center pt-5 pb-6">
          {uploading ? (
            <>
              <svg className="w-8 h-8 text-gray-400 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <p className="text-sm text-gray-500 mt-2">处理中... / Processing...</p>
            </>
          ) : isComplete ? (
            <>
              <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
              </svg>
              <p className="text-sm text-green-600 mt-2">点击可继续添加或替换图片 / Click to add or replace</p>
            </>
          ) : (
            <>
              <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <p className="text-sm text-gray-500 mt-2">点击上传 {requiredCount - uploadedCount} 张图片 / Click to upload {requiredCount - uploadedCount} images</p>
              <p className="text-xs text-gray-400">支持 JPG、PNG、GIF、WebP，可一次选择多张</p>
            </>
          )}
        </div>
      </label>

      {/* Message display */}
      {message && (
        <div className={`text-sm px-3 py-2 rounded-lg ${
          message.type === 'success' ? 'bg-green-50 text-green-700' :
          message.type === 'error' ? 'bg-red-50 text-red-700' :
          'bg-blue-50 text-blue-700'
        }`}>
          {message.text}
        </div>
      )}

      {/* Image grid */}
      {images.length > 0 && (
        <div className="grid grid-cols-2 gap-3">
          {images.map((img, idx) => (
            <div key={idx} className="relative group">
              {img ? (
                <div className="relative">
                  <img
                    src={img}
                    alt={`答案 ${idx + 1} / Answer ${idx + 1}`}
                    className="w-full h-32 object-cover rounded-xl border-2 border-gray-200"
                  />
                  <button
                    onClick={() => removeImage(idx)}
                    className="absolute top-1 right-1 w-7 h-7 bg-red-500 text-white rounded-full text-xs opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center shadow-lg"
                    title="移除 / Remove"
                  >
                    ✕
                  </button>
                  <span className="absolute bottom-1 left-1 bg-gradient-to-r from-purple-500 to-indigo-500 text-white text-xs px-2 py-0.5 rounded-full font-medium shadow">
                    答案 {idx + 1}
                  </span>
                </div>
              ) : (
                <div className="w-full h-32 border-2 border-dashed border-gray-300 rounded-xl flex flex-col items-center justify-center text-gray-400 bg-gray-50">
                  <span className="text-2xl font-bold">{idx + 1}</span>
                  <span className="text-xs mt-1">空 / Empty</span>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Completion status */}
      {!isComplete && uploadedCount > 0 && (
        <p className="text-sm text-amber-600">
          ⚠️ 还需要 {requiredCount - uploadedCount} 张图片 / Need {requiredCount - uploadedCount} more images
        </p>
      )}

      {isComplete && (
        <p className="text-sm text-green-600">
          ✅ 所有 {requiredCount} 张图片已上传完成 / All {requiredCount} images uploaded
        </p>
      )}
    </div>
  );
}
