import { motion } from 'motion/react';
import { useState, useCallback } from 'react';
import { Upload, Image as ImageIcon, X } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Card } from '@/app/components/ui/card';
import { Progress } from '@/app/components/ui/progress';

interface UploadPageProps {
  onNavigate: (page: string) => void;
  onImageUpload: (image: string, fileName: string) => void;
}

export function UploadPage({ onNavigate, onImageUpload }: UploadPageProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string>('');
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const file = e.dataTransfer.files[0];
    if (file && (file.type === 'image/jpeg' || file.type === 'image/png')) {
      processFile(file);
    }
  }, []);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  }, []);

  const processFile = (file: File) => {
    setIsUploading(true);
    setUploadProgress(0);
    setFileName(file.name);

    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;

      // Simulate upload progress
      const interval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(() => {
              setIsUploading(false);
              setUploadedImage(result);
            }, 300);
            return 100;
          }
          return prev + 10;
        });
      }, 100);
    };
    reader.readAsDataURL(file);
  };

  const handleAnalyze = () => {
    if (uploadedImage) {
      onImageUpload(uploadedImage, fileName);
      onNavigate('risk');
    }
  };

  const handleRemoveImage = () => {
    setUploadedImage(null);
    setUploadProgress(0);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-br from-[#f8f9fa] to-[#e9ecef] py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-[#023e8a] mb-4">
              Upload Oral Lesion Image
            </h1>
            <p className="text-gray-600 text-lg">
              Upload a clear image of the oral lesion for AI analysis
            </p>
          </div>

          <Card className="p-8">
            {!uploadedImage ? (
              <motion.div
                className={`border-3 border-dashed rounded-xl p-12 transition-all ${isDragging
                    ? 'border-[#00a8cc] bg-[#caf0f8]'
                    : 'border-gray-300 bg-white'
                  }`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                whileHover={{ scale: 1.01 }}
              >
                <div className="text-center">
                  <motion.div
                    className="mx-auto w-20 h-20 bg-gradient-to-br from-[#00a8cc] to-[#0077b6] rounded-full flex items-center justify-center mb-6"
                    animate={{
                      scale: isDragging ? [1, 1.1, 1] : 1
                    }}
                    transition={{
                      duration: 0.5,
                      repeat: isDragging ? Infinity : 0
                    }}
                  >
                    {isDragging ? (
                      <Upload className="w-10 h-10 text-white" />
                    ) : (
                      <ImageIcon className="w-10 h-10 text-white" />
                    )}
                  </motion.div>

                  <h3 className="text-xl font-bold text-[#023e8a] mb-2">
                    {isDragging ? 'Drop image here' : 'Drag & Drop Image'}
                  </h3>
                  <p className="text-gray-600 mb-6">
                    or click to browse files
                  </p>

                  <input
                    type="file"
                    accept="image/jpeg,image/png"
                    onChange={handleFileSelect}
                    className="hidden"
                    id="file-upload"
                  />
                  <label htmlFor="file-upload">
                    <Button
                      className="bg-[#0077b6] hover:bg-[#023e8a] text-white"
                      size="lg"
                      asChild
                    >
                      <span>Browse Files</span>
                    </Button>
                  </label>

                  <p className="text-sm text-gray-500 mt-4">
                    Accepted formats: JPG, PNG (Max 10MB)
                  </p>
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
              >
                <div className="relative">
                  <img
                    src={uploadedImage}
                    alt="Uploaded lesion"
                    className="w-full h-96 object-contain bg-gray-100 rounded-lg"
                  />
                  <motion.button
                    onClick={handleRemoveImage}
                    className="absolute top-4 right-4 bg-red-500 hover:bg-red-600 text-white p-2 rounded-full"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <X className="w-5 h-5" />
                  </motion.button>
                </div>

                <div className="mt-6 text-center">
                  <p className="text-green-600 font-semibold mb-4">
                    ✓ Image uploaded successfully
                  </p>
                  <Button
                    onClick={handleAnalyze}
                    className="bg-[#0077b6] hover:bg-[#023e8a] text-white px-8 py-6 text-lg"
                    size="lg"
                  >
                    Analyze Image
                  </Button>
                </div>
              </motion.div>
            )}

            {isUploading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-6"
              >
                <div className="flex justify-between text-sm text-gray-600 mb-2">
                  <span>Uploading...</span>
                  <span>{uploadProgress}%</span>
                </div>
                <Progress value={uploadProgress} className="h-2" />
              </motion.div>
            )}
          </Card>

          <motion.div
            className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <h4 className="font-semibold text-[#023e8a] mb-2">
              Image Guidelines:
            </h4>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• Ensure good lighting and focus</li>
              <li>• Capture the entire lesion area</li>
              <li>• Avoid blurry or dark images</li>
              <li>• Use a clean, unobstructed view</li>
            </ul>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
