const multer = require('multer');

const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
  const allowed = ['image/jpeg','image/png','image/gif','image/webp','video/mp4','video/quicktime','video/webm'];
  if (allowed.includes(file.mimetype)) cb(null, true);
  else cb(new Error('File type not allowed'), false);
};

const limits = {
  fileSize: 100 * 1024 * 1024 // 100MB max (enforced per-type in controller)
};

module.exports = multer({ storage, fileFilter, limits });
EOF