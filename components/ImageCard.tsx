
import React from 'react';
import type { ImageFile } from '../types';
import { LinkIcon } from './icons/LinkIcon';
import { TrashIcon } from './icons/TrashIcon';

interface ImageCardProps {
  image: ImageFile;
  onDelete: (imageId: string) => void;
  onShare: () => void;
}

const formatBytes = (bytes: number, decimals = 2) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
};

export const ImageCard: React.FC<ImageCardProps> = ({ image, onDelete, onShare }) => {
  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete "${image.name}"?`)) {
      onDelete(image.id);
    }
  };

  return (
    <div className="group relative bg-white rounded-lg shadow-md overflow-hidden transition-shadow hover:shadow-xl">
      <div className="w-full h-40 bg-slate-200 flex items-center justify-center">
        <img src={image.thumbUrl} alt={image.name} className="object-cover w-full h-full" />
      </div>
      <div className="p-4">
        <p className="text-sm font-semibold text-slate-800 truncate" title={image.name}>
          {image.name}
        </p>
        <p className="text-xs text-slate-500">{formatBytes(image.size)}</p>
      </div>
      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-300 flex items-center justify-center space-x-3 opacity-0 group-hover:opacity-100">
        <button
          onClick={onShare}
          className="p-2 bg-white rounded-full text-slate-700 hover:bg-indigo-100 hover:text-indigo-600 transition-colors"
          title="Create Share Link"
        >
          <LinkIcon className="w-5 h-5" />
        </button>
        <button
          onClick={handleDelete}
          className="p-2 bg-white rounded-full text-slate-700 hover:bg-red-100 hover:text-red-600 transition-colors"
          title="Delete Image"
        >
          <TrashIcon className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
