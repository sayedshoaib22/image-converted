
import React, { useState } from 'react';
import type { ImageFile } from '../types';
import { XIcon } from './icons/XIcon';
import { CopyIcon } from './icons/CopyIcon';
import { CheckIcon } from './icons/CheckIcon';

interface ShareModalProps {
  image: ImageFile;
  onClose: () => void;
  showToast: (message: string, type: 'success' | 'error') => void;
}

export const ShareModal: React.FC<ShareModalProps> = ({ image, onClose, showToast }) => {
  const [copied, setCopied] = useState(false);
  // Generate a fake but plausible share link
  const shareLink = `${window.location.origin}/share/${image.id.substring(0, 16)}`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(shareLink).then(() => {
      setCopied(true);
      showToast('Link copied to clipboard!', 'success');
      setTimeout(() => {
        setCopied(false);
        onClose();
      }, 1500);
    }, (err) => {
      console.error('Could not copy text: ', err);
      showToast('Failed to copy link.', 'error');
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-40 flex items-center justify-center p-4" onClick={onClose}>
      <div className="relative bg-white rounded-lg shadow-xl w-full max-w-lg p-6" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600">
          <XIcon className="w-6 h-6" />
        </button>
        <h3 className="text-xl font-semibold mb-4 text-slate-800">Share Image</h3>
        <div className="w-full h-48 mb-4 bg-slate-100 rounded-md flex items-center justify-center overflow-hidden">
            <img src={image.url} alt={image.name} className="max-w-full max-h-full object-contain" />
        </div>
        <p className="text-sm text-slate-600 mb-2">Anyone with this link can view the image:</p>
        <div className="flex items-center space-x-2">
          <input
            type="text"
            readOnly
            value={shareLink}
            className="flex-grow bg-slate-100 border border-slate-300 rounded-md px-3 py-2 text-sm text-slate-700"
          />
          <button
            onClick={copyToClipboard}
            className="flex items-center px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
          >
            {copied ? <CheckIcon className="w-5 h-5 mr-2" /> : <CopyIcon className="w-5 h-5 mr-2" />}
            {copied ? 'Copied!' : 'Copy'}
          </button>
        </div>
      </div>
    </div>
  );
};
