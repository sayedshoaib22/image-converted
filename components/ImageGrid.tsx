
import React, { useState } from 'react';
import type { ImageFile } from '../types';
import { ImageCard } from './ImageCard';
import { ShareModal } from './ShareModal';

interface ImageGridProps {
  images: ImageFile[];
  onDelete: (imageId: string) => void;
  showToast: (message: string, type: 'success' | 'error') => void;
}

export const ImageGrid: React.FC<ImageGridProps> = ({ images, onDelete, showToast }) => {
  const [sharingImage, setSharingImage] = useState<ImageFile | null>(null);

  if (images.length === 0) {
    return (
      <div className="text-center py-16 bg-white rounded-xl shadow-md">
        <h3 className="text-xl font-semibold text-slate-700">Your cloud is empty</h3>
        <p className="text-slate-500 mt-2">Upload an image to get started!</p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-800 mb-6">Your Images</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {images.slice().reverse().map((image) => (
          <ImageCard
            key={image.id}
            image={image}
            onDelete={onDelete}
            onShare={() => setSharingImage(image)}
          />
        ))}
      </div>
      {sharingImage && (
        <ShareModal 
          image={sharingImage} 
          onClose={() => setSharingImage(null)} 
          showToast={showToast}
        />
      )}
    </div>
  );
};
