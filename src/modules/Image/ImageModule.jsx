import { useState, useEffect } from 'react';
import { Wand2, Grid, List } from 'lucide-react';
import ImagePreview from './ImagePreview';
import Button from '../../components/Button';
import Loader from '../../components/Loader';
import ProviderSelector from '../../components/ProviderSelector';
import { generateImage, getProvider, setProvider } from '../../api';
import { saveToStore, getAllFromStore, deleteFromStore, updateInStore } from '../../utils/storage';

const ImageModule = () => {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [images, setImages] = useState([]);
  const [viewMode, setViewMode] = useState('grid');
  const [filter, setFilter] = useState('all');
  const [provider, setProviderState] = useState(getProvider());

  const handleProviderChange = (newProvider) => {
    setProvider(newProvider);
    setProviderState(newProvider);
  };

  useEffect(() => {
    loadImages();
  }, []);

  const loadImages = async () => {
    const allImages = await getAllFromStore('images');
    setImages(allImages.reverse());
  };

  const handleGenerate = async () => {
    if (!prompt.trim() || loading) return;

    setLoading(true);
    try {
      const imageUrls = await generateImage(prompt, 1);
      
      for (const url of imageUrls) {
        await saveToStore('images', {
          url,
          prompt,
          favorite: false,
        });
      }
      
      await loadImages();
      setPrompt('');
    } catch (error) {
      console.error('Error generating image:', error);
      alert(`Failed to generate image: ${error.message || 'Unknown error'}. Please check your API key and try again.`);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (confirm('Delete this image?')) {
      await deleteFromStore('images', id);
      loadImages();
    }
  };

  const handleFavorite = async (id) => {
    const image = images.find(img => img.id === id);
    if (image) {
      await updateInStore('images', id, { ...image, favorite: !image.favorite });
      loadImages();
    }
  };

  const filteredImages = images.filter(img => {
    if (filter === 'favorites') return img.favorite;
    return true;
  });

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 rounded-lg p-4 md:p-6 mb-4 border border-gray-200 dark:border-gray-700">
        <h2 className="text-xl md:text-2xl font-bold mb-4">AI Image Generator</h2>
        
        <div className="mb-4">
          <ProviderSelector value={provider} onChange={handleProviderChange} />
        </div>
        
        <div className="flex flex-col sm:flex-row gap-2 mb-4">
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleGenerate()}
            placeholder="Describe the image you want to generate..."
            className="flex-1 input-field"
            disabled={loading}
          />
          <Button onClick={handleGenerate} disabled={loading || !prompt.trim()} className="w-full sm:w-auto">
            <Wand2 className="w-5 h-5 mr-2" />
            Generate
          </Button>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex gap-2">
            <Button
              variant={filter === 'all' ? 'primary' : 'secondary'}
              onClick={() => setFilter('all')}
            >
              All
            </Button>
            <Button
              variant={filter === 'favorites' ? 'primary' : 'secondary'}
              onClick={() => setFilter('favorites')}
            >
              Favorites
            </Button>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded ${viewMode === 'grid' ? 'bg-blue-600 text-white' : 'bg-gray-200 dark:bg-gray-700'}`}
            >
              <Grid className="w-5 h-5" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded ${viewMode === 'list' ? 'bg-blue-600 text-white' : 'bg-gray-200 dark:bg-gray-700'}`}
            >
              <List className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Images Grid */}
      <div className="flex-1 overflow-y-auto">
        {loading && (
          <div className="flex justify-center py-12">
            <Loader size="lg" text="Generating image..." />
          </div>
        )}

        {!loading && filteredImages.length === 0 && (
          <div className="flex items-center justify-center h-64 text-gray-500 dark:text-gray-400">
            <p>No images yet. Generate your first image!</p>
          </div>
        )}

        <div className={`${
          viewMode === 'grid' 
            ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4' 
            : 'space-y-4'
        }`}>
          {filteredImages.map((image) => (
            <ImagePreview
              key={image.id}
              image={image}
              onDelete={handleDelete}
              onFavorite={handleFavorite}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ImageModule;
