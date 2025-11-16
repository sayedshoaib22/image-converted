
import React, { useState, useEffect, useCallback } from 'react';
import type { User, ImageFile } from '../types';
import { StorageMeter } from './StorageMeter';
import { ImageUploader } from './ImageUploader';
import { ImageGrid } from './ImageGrid';
import { Toast } from './Toast';

interface DashboardProps {
  user: User;
  onUserUpdate: (user: User) => void;
}

const FREE_USER_LIMIT = 200 * 1024 * 1024; // 200 MB
const PREMIUM_USER_LIMIT = 1024 * 1024 * 1024; // 1 GB
const MAX_IMAGE_SIZE = 16 * 1024 * 1024; // 16MB

export const Dashboard: React.FC<DashboardProps> = ({ user, onUserUpdate }) => {
  const [images, setImages] = useState<ImageFile[]>([]);
  const [usedStorage, setUsedStorage] = useState(0);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const storageLimit = user.plan === 'premium' ? PREMIUM_USER_LIMIT : FREE_USER_LIMIT;

  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const loadDataFromLocalStorage = useCallback(() => {
    const storedImages = localStorage.getItem('simple-cloud-images');
    if (storedImages) {
      try {
        const parsedImages: ImageFile[] = JSON.parse(storedImages);
        setImages(parsedImages);
        const totalSize = parsedImages.reduce((acc, img) => acc + img.size, 0);
        setUsedStorage(totalSize);
      } catch (e) {
        console.error("Failed to parse images from local storage", e);
        localStorage.removeItem('simple-cloud-images');
      }
    }
  }, []);

  useEffect(() => {
    loadDataFromLocalStorage();
  }, [loadDataFromLocalStorage]);

  const handleUpload = (newImage: ImageFile) => {
    if (newImage.size > MAX_IMAGE_SIZE) {
        showToast(`File is too large (max ${MAX_IMAGE_SIZE / 1024 / 1024}MB)`, 'error');
        return;
    }
    if (usedStorage + newImage.size > storageLimit) {
      showToast('Storage quota exceeded!', 'error');
      return;
    }
    const updatedImages = [...images, newImage];
    setImages(updatedImages);
    setUsedStorage(prev => prev + newImage.size);
    localStorage.setItem('simple-cloud-images', JSON.stringify(updatedImages));
    showToast('Image uploaded successfully!', 'success');
  };

  const handleDelete = (imageId: string) => {
    const imageToDelete = images.find(img => img.id === imageId);
    if (imageToDelete) {
      const updatedImages = images.filter(img => img.id !== imageId);
      setImages(updatedImages);
      setUsedStorage(prev => prev - imageToDelete.size);
      localStorage.setItem('simple-cloud-images', JSON.stringify(updatedImages));
      showToast('Image deleted.', 'success');
    }
  };

  const handleUpgrade = () => {
    const updatedUser = { ...user, plan: 'premium' as const };
    onUserUpdate(updatedUser);
    showToast('Upgraded to Premium! Enjoy 1GB of storage.', 'success');
  };

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold text-slate-800">Hello, {user.email}</h1>
      <StorageMeter used={usedStorage} total={storageLimit} plan={user.plan} onUpgrade={handleUpgrade} />
      <ImageUploader onUpload={handleUpload} />
      <ImageGrid images={images} onDelete={handleDelete} showToast={showToast} />
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
};
