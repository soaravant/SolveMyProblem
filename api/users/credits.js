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

      console.log(`Updating credits for user ${userId}, credits: ${credits}`);

      const user = await User.findByPk(userId);
      if (user) {
        user.credits += credits;
        await user.save();
        console.log(`Credits updated successfully. New balance: ${user.credits}`);
        res.json({ message: 'Credits updated successfully', credits: user.credits });
      } else {
        console.log(`User not found: ${userId}`);
        res.status(404).json({ message: 'User not found' });
      }
    } catch (error) {
      console.error('Error updating user credits:', error.message);
      res.status(500).json({ message: 'Server error', details: error.message });
    }
  });
}
