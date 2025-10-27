import React, { useState } from 'react';
import { X, GripVertical, Upload } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface ImageItem {
  file?: File;
  preview: string;
  isExisting?: boolean;
}

interface ReorderableImageGalleryProps {
  images: ImageItem[];
  onImagesChange: (images: ImageItem[]) => void;
  maxImages?: number;
  className?: string;
}

export const ReorderableImageGallery: React.FC<ReorderableImageGalleryProps> = ({
  images,
  onImagesChange,
  maxImages = 10,
  className,
}) => {
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    const remainingSlots = maxImages - images.length;
    const filesToAdd = files.slice(0, remainingSlots);

    const newImages: ImageItem[] = filesToAdd.map((file) => ({
      file,
      preview: URL.createObjectURL(file),
      isExisting: false,
    }));

    onImagesChange([...images, ...newImages]);
  };

  const removeImage = (index: number) => {
    const newImages = images.filter((_, i) => i !== index);
    onImagesChange(newImages);
  };

  const handleDragStart = (index: number) => {
    setDraggedIndex(index);
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    setDragOverIndex(index);
  };

  const handleDragEnd = () => {
    if (draggedIndex !== null && dragOverIndex !== null && draggedIndex !== dragOverIndex) {
      const newImages = [...images];
      const [draggedItem] = newImages.splice(draggedIndex, 1);
      newImages.splice(dragOverIndex, 0, draggedItem);
      onImagesChange(newImages);
    }
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  const handleDragLeave = () => {
    setDragOverIndex(null);
  };

  const moveImage = (fromIndex: number, direction: 'left' | 'right') => {
    const toIndex = direction === 'left' ? fromIndex - 1 : fromIndex + 1;
    if (toIndex < 0 || toIndex >= images.length) return;

    const newImages = [...images];
    [newImages[fromIndex], newImages[toIndex]] = [newImages[toIndex], newImages[fromIndex]];
    onImagesChange(newImages);
  };

  return (
    <div className={cn('space-y-4', className)}>
      {/* Upload Button */}
      {images.length < maxImages && (
        <div>
          <label htmlFor="image-upload" className="cursor-pointer">
            <Card className="border-2 border-dashed border-muted-foreground/25 hover:border-muted-foreground/50 transition-colors p-8">
              <div className="flex flex-col items-center justify-center gap-2 text-muted-foreground">
                <Upload className="h-8 w-8" />
                <p className="text-sm font-medium">Upload Images</p>
                <p className="text-xs">
                  {images.length} / {maxImages} images uploaded
                </p>
              </div>
            </Card>
          </label>
          <input
            id="image-upload"
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={handleImageUpload}
          />
        </div>
      )}

      {/* Image Grid */}
      {images.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {images.map((image, index) => (
            <div
              key={index}
              draggable
              onDragStart={() => handleDragStart(index)}
              onDragOver={(e) => handleDragOver(e, index)}
              onDragEnd={handleDragEnd}
              onDragLeave={handleDragLeave}
              className={cn(
                'relative group aspect-square rounded-lg overflow-hidden border-2 transition-all cursor-move',
                draggedIndex === index && 'opacity-50',
                dragOverIndex === index && 'border-primary ring-2 ring-primary',
                dragOverIndex !== index && 'border-border'
              )}
            >
              {/* Image */}
              <img
                src={image.preview}
                alt={`Product ${index + 1}`}
                className="w-full h-full object-cover"
              />

              {/* Drag Handle */}
              <div className="absolute top-2 left-2 bg-black/60 text-white p-1 rounded opacity-0 group-hover:opacity-100 transition-opacity cursor-grab active:cursor-grabbing">
                <GripVertical className="h-4 w-4" />
              </div>

              {/* Remove Button */}
              <Button
                type="button"
                variant="destructive"
                size="icon"
                className="absolute top-2 right-2 h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={() => removeImage(index)}
              >
                <X className="h-4 w-4" />
              </Button>

              {/* Primary Badge */}
              {index === 0 && (
                <div className="absolute bottom-2 left-2 bg-primary text-primary-foreground px-2 py-1 text-xs rounded font-medium">
                  Primary
                </div>
              )}

              {/* Existing Badge */}
              {image.isExisting && (
                <div className="absolute bottom-2 right-2 bg-blue-500 text-white px-2 py-1 text-xs rounded">
                  Current
                </div>
              )}

              {/* Arrow Navigation (Mobile) */}
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity md:hidden">
                {index > 0 && (
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    className="h-6 px-2"
                    onClick={() => moveImage(index, 'left')}
                  >
                    ←
                  </Button>
                )}
                {index < images.length - 1 && (
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    className="h-6 px-2"
                    onClick={() => moveImage(index, 'right')}
                  >
                    →
                  </Button>
                )}
              </div>

              {/* Image Number */}
              <div className="absolute top-2 left-1/2 -translate-x-1/2 bg-black/60 text-white px-2 py-0.5 text-xs rounded">
                {index + 1}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Instructions */}
      {images.length > 0 && (
        <p className="text-xs text-muted-foreground">
          💡 Drag and drop images to reorder. The first image will be the primary product image.
        </p>
      )}
    </div>
  );
};

