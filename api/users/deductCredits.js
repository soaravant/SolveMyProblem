import { authenticateToken } from '../../middleware/auth';
import User from '../../models/User';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  // Apply authentication middleware
  authenticateToken(req, res, async () => {
    try {
      const { credits } = req.body;
      const userId = req.user.userId;

      if (typeof credits !== 'number' || credits <= 0) {
        return res.status(400).json({ message: 'Invalid credits amount' });
      }

      const user = await User.findByPk(userId);
      if (user) {
        if (user.credits >= credits) {
          user.credits -= credits;
          await user.save();
          console.log(`Credits deducted successfully. New balance: ${user.credits}`);
          res.json({ message: 'Credits deducted successfully', credits: user.credits });
        } else {
          console.log(`Insufficient credits for user ${userId}`);
          res.status(400).json({ message: 'Insufficient credits' });
        }
      } else {
        console.log(`User not found: ${userId}`);
        res.status(404).json({ message: 'User not found' });
      }
    } catch (error) {
      console.error('Error deducting user credits:', error.message);
      res.status(500).json({ message: 'Server error', details: error.message });
    }
  });
}
