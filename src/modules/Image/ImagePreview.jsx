import { Download, Trash2, Heart } from 'lucide-react';
import Button from '../../components/Button';

const ImagePreview = ({ image, onDelete, onFavorite }) => {
  const handleDownload = () => {
    const a = document.createElement('a');
    a.href = image.url;
    a.download = `image-${Date.now()}.png`;
    a.click();
  };

  return (
    <div className="group relative bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow">
      <img
        src={image.url}
        alt={image.prompt}
        className="w-full h-64 object-cover"
      />
      
      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100">
        <div className="flex gap-2">
          <Button variant="secondary" onClick={handleDownload}>
            <Download className="w-5 h-5" />
          </Button>
          <Button 
            variant={image.favorite ? "success" : "secondary"} 
            onClick={() => onFavorite(image.id)}
          >
            <Heart className={`w-5 h-5 ${image.favorite ? 'fill-current' : ''}`} />
          </Button>
          <Button variant="danger" onClick={() => onDelete(image.id)}>
            <Trash2 className="w-5 h-5" />
          </Button>
        </div>
      </div>

      <div className="p-4">
        <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
          {image.prompt}
        </p>
        <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">
          {new Date(image.timestamp).toLocaleDateString()}
        </p>
      </div>
    </div>
  );
};

export default ImagePreview;
