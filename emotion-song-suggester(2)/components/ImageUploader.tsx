import React, { useRef } from 'react';
import { UploadIcon } from './icons';

interface ImageUploaderProps {
  onImageUpload: (file: File) => void;
  imageUrl: string | null;
  isLoading: boolean;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageUpload, imageUrl, isLoading }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onImageUpload(file);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };
  
  const styles: React.CSSProperties = {
    width: '100%',
    maxWidth: '320px',
    aspectRatio: '1 / 1',
    border: '2px dashed var(--input-border)',
    borderRadius: '1rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    padding: '1rem',
    transition: 'all 0.3s ease',
    backgroundColor: 'var(--input-bg)',
    cursor: isLoading ? 'wait' : 'pointer',
    position: 'relative',
    overflow: 'hidden',
  };
  
  const hoverStyles: React.CSSProperties = {
     borderColor: 'var(--text-color-accent)',
     backgroundColor: 'var(--panel-bg)'
  };

  const [isHovered, setIsHovered] = React.useState(false);

  return (
    <div
      onClick={!isLoading ? handleClick : undefined}
      style={{...styles, ...(!isLoading && isHovered ? hoverStyles : {})}}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        style={{ display: 'none' }}
        disabled={isLoading}
      />
      {imageUrl ? (
        <img src={imageUrl} alt="Uploaded preview" style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain', borderRadius: '0.5rem' }} />
      ) : (
        <div style={{ color: 'var(--text-color-secondary)', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <UploadIcon />
          <p style={{ marginTop: '0.5rem', fontWeight: 600 }}>Click to upload a photo</p>
          <p style={{ fontSize: '0.875rem' }}>PNG, JPG, or WEBP</p>
        </div>
      )}
    </div>
  );
};

export default ImageUploader;
