import React, { useState } from 'react';
import { Upload, X, CheckCircle } from 'lucide-react';
import Button from '../ui/Button';
import { showError } from '../../utils/toast';

const ImageUploader = ({
  label = 'Upload Image',
  value = '',
  onChange,
  onUploadApi,
  aspectRatio = 'aspect-video',
}) => {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  // Safely extract string URL if value was inadvertently passed as an object
  const imageUrl =
    typeof value === 'object' && value !== null
      ? (value.secure_url || value.url || '')
      : typeof value === 'string'
      ? value
      : '';

  const handleFileSelect = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      showError('Please select a valid image file (PNG, JPG, WebP).');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      showError('Image size must be under 5MB.');
      return;
    }

    try {
      setUploading(true);
      setProgress(10);

      const uploadedUrl = await onUploadApi(file, (percent) => setProgress(percent));
      const cleanUrl =
        typeof uploadedUrl === 'object' && uploadedUrl !== null
          ? (uploadedUrl.secure_url || uploadedUrl.url || '')
          : uploadedUrl;

      onChange(cleanUrl);
    } catch (error) {
      showError(error.parsedMessage || 'Image upload failed. Please try again.');
    } finally {
      setUploading(false);
      setProgress(0);
    }
  };

  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-semibold text-slate-300">{label}</label>

      {imageUrl ? (
        <div className={`relative rounded-xl overflow-hidden border border-slate-800 bg-slate-950 ${aspectRatio} group w-full`}>
          <img src={imageUrl} alt="Uploaded media" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-slate-950/70 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-2">
            <Button variant="danger" size="sm" icon={X} onClick={() => onChange('')}>
              Remove
            </Button>
          </div>
          <div className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 text-[10px] font-bold flex items-center gap-1 backdrop-blur-md">
            <CheckCircle className="w-3 h-3" /> Uploaded
          </div>
        </div>
      ) : (
        <label
          className={`border-2 border-dashed border-slate-800 hover:border-brand-500/60 rounded-xl bg-slate-900/40 hover:bg-slate-900 flex flex-col items-center justify-center p-4 cursor-pointer transition-all ${aspectRatio} w-full`}
        >
          <input type="file" accept="image/*" className="hidden" onChange={handleFileSelect} disabled={uploading} />
          {uploading ? (
            <div className="text-center space-y-2">
              <div className="w-8 h-8 rounded-full border-2 border-brand-500 border-t-transparent animate-spin mx-auto" />
              <span className="text-xs text-brand-400 font-semibold block">Uploading {progress}%</span>
            </div>
          ) : (
            <div className="text-center space-y-1 text-slate-400">
              <Upload className="w-6 h-6 mx-auto text-brand-400" />
              <span className="text-xs font-semibold text-slate-200 block">Click to upload image</span>
              <span className="text-[10px] text-slate-500 block">PNG, JPG, WebP up to 5MB</span>
            </div>
          )}
        </label>
      )}
    </div>
  );
};

export default ImageUploader;
