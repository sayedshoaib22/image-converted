
import React, { useState, useRef } from 'react';
import type { ImageFile } from '../types';
import { UploadCloudIcon } from './icons/UploadCloudIcon';

interface ImageUploaderProps {
  onUpload: (image: ImageFile) => void;
}

const MAX_IMAGE_DIMENSION = 1920;
const THUMB_MAX_DIMENSION = 256;

const createImageFromFile = (file: File, maxDimension: number): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (e) => {
            const img = new Image();
            img.onload = () => {
                const canvas = document.createElement('canvas');
                let { width, height } = img;

                if (width > height) {
                    if (width > maxDimension) {
                        height = Math.round((height * maxDimension) / width);
                        width = maxDimension;
                    }
                } else {
                    if (height > maxDimension) {
                        width = Math.round((width * maxDimension) / height);
                        height = maxDimension;
                    }
                }
                canvas.width = width;
                canvas.height = height;
                const ctx = canvas.getContext('2d');
                if (!ctx) return reject('Could not get canvas context');
                ctx.drawImage(img, 0, 0, width, height);
                resolve(canvas.toDataURL(file.type, 0.85)); // 85% quality
            };
            img.onerror = reject;
            img.src = e.target?.result as string;
        };
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
};

export const ImageUploader: React.FC<ImageUploaderProps> = ({ onUpload }) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUploadClick = async () => {
    if (!selectedFile) return;

    setIsUploading(true);
    try {
        const compressedUrl = await createImageFromFile(selectedFile, MAX_IMAGE_DIMENSION);
        const thumbUrl = await createImageFromFile(selectedFile, THUMB_MAX_DIMENSION);

        // Get size of compressed image
        const blob = await fetch(compressedUrl).then(res => res.blob());

        const newImage: ImageFile = {
            id: `${Date.now()}-${selectedFile.name}`,
            name: selectedFile.name,
            size: blob.size,
            url: compressedUrl,
            thumbUrl: thumbUrl,
            uploadedAt: new Date().toISOString(),
        };

        onUpload(newImage);
    } catch (error) {
        console.error("Image processing failed:", error);
    } finally {
        setIsUploading(false);
        setSelectedFile(null);
        setPreview(null);
        if(fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-md">
      <h3 className="text-lg font-semibold text-slate-700 mb-4">Upload New Image</h3>
      <div className="flex flex-col md:flex-row items-center gap-4">
        <div className="w-full md:w-1/2">
          <label htmlFor="file-upload" className="flex flex-col items-center justify-center w-full h-48 border-2 border-slate-300 border-dashed rounded-lg cursor-pointer bg-slate-50 hover:bg-slate-100 transition-colors">
            <div className="flex flex-col items-center justify-center pt-5 pb-6">
              <UploadCloudIcon className="w-10 h-10 mb-3 text-slate-400" />
              <p className="mb-2 text-sm text-slate-500"><span className="font-semibold">Click to upload</span> or drag and drop</p>
              <p className="text-xs text-slate-500">PNG, JPG, GIF, WEBP (MAX. 16MB)</p>
            </div>
            <input id="file-upload" type="file" className="hidden" accept="image/png, image/jpeg, image/gif, image/webp" onChange={handleFileChange} ref={fileInputRef} />
          </label>
        </div>
        <div className="w-full md:w-1/2 flex flex-col items-center">
            {preview && (
                <div className="w-48 h-48 border rounded-lg overflow-hidden flex items-center justify-center bg-slate-100 mb-4">
                    <img src={preview} alt="Image preview" className="object-cover h-full w-full" />
                </div>
            )}
            <button
                onClick={handleUploadClick}
                disabled={!selectedFile || isUploading}
                className="w-full md:w-48 flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-300 transition-colors"
            >
                {isUploading ? 'Uploading...' : 'Upload'}
            </button>
        </div>
      </div>
    </div>
  );
};
