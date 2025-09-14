import multer from 'multer';
import { authenticateToken } from '../../middleware/auth';
import Problem from '../../models/Problem';
import User from '../../models/User';

// Configure multer for file uploads
const storage = multer.memoryStorage();
const upload = multer({ storage });

// Disable body parsing for this route since we're using multer
export const config = {
  api: {
    bodyParser: false,
  },
};

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  // Apply authentication middleware
  authenticateToken(req, res, async () => {
    try {
      // Use multer to handle file upload
      upload.single('file')(req, res, async (err) => {
        if (err) {
          console.error('Multer error:', err);
          return res.status(400).json({ message: 'File upload error' });
        }

        const { title } = req.body;

        // Check if file is present
        if (!req.file) {
          console.error('No file attached in the request');
          return res.status(400).json({ message: 'No file provided' });
        }

        // Check if title is present
        if (!title) {
          console.error('No title provided in the request');
          return res.status(400).json({ message: 'Title is required' });
        }

        // Check if user is authenticated
        if (!req.user || !req.user.userId) {
          console.error('User is not authenticated');
          return res.status(401).json({ message: 'Unauthorized' });
        }

        const fileBuffer = req.file.buffer;
        let data;

        // Parse the JSON file
        try {
          data = JSON.parse(fileBuffer.toString());
        } catch (parseError) {
          console.error('Error parsing JSON file:', parseError);
          return res.status(400).json({ message: 'Invalid JSON file', error: parseError.message });
        }

        // Calculate cost based on Locations array size
        const locations = data?.Locations;
        if (!Array.isArray(locations)) {
          console.error('Locations array is missing or invalid in the JSON data');
          return res.status(400).json({ message: 'Invalid JSON data: Locations array is missing or invalid' });
        }

        const cost = locations.length;

        // Check and deduct credits from user
        const user = await User.findByPk(req.user.userId);
        if (!user) {
          return res.status(404).json({ message: 'User not found' });
        }

        if (user.credits < cost) {
          return res.status(400).json({ message: 'Insufficient credits' });
        }

        // Deduct credits
        user.credits -= cost;
        await user.save();

        // Create new problem entry in the database
        const newProblem = await Problem.create({
          title,
          data,
          userId: req.user.userId,
          fileData: fileBuffer,
          fileName: req.file.originalname,
          fileType: req.file.mimetype,
        });

        // For now, we'll mark it as solved (in a real app, you'd call a solver service)
        newProblem.status = 'solved';
        newProblem.solution = { message: 'Solution would be generated here' };
        await newProblem.save();

        res.status(201).json({
          message: 'Problem created and solved successfully',
          problem: newProblem,
        });
      });
    } catch (error) {
      console.error('Error creating problem:', error);
      res.status(500).json({ message: 'Error creating problem', error: error.message });
    }
  });
}
