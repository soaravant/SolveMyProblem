import { authenticateToken } from '../../middleware/auth';
import User from '../../models/User';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  // Apply authentication middleware
  authenticateToken(req, res, async () => {
    try {
      const userId = req.user.userId;
      const user = await User.findByPk(userId);

      if (user) {
        res.json({ credits: user.credits });
      } else {
        res.status(404).json({ message: 'User not found' });
      }
    } catch (error) {
      console.error('Error fetching credits:', error);
      res.status(500).json({ message: 'Server error' });
    }
  });
}
