import multer from 'multer';

// Configure multer for memory storage
const storage = multer.memoryStorage();

// Create multer instance
const upload = multer({
  storage,
  limits: {
    fileSize: 100 * 1024 * 1024, // 100MB limit
  }
});

// Export configured multer instances
export const uploadSingle = upload.single('thumbnail');
export const uploadVideoWithThumbnail = upload.fields([
  { name: 'video', maxCount: 1 },
  { name: 'thumbnail', maxCount: 1 }
]);
