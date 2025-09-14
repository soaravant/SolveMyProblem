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

      console.log(`Processing payment for user ${userId}, credits: ${credits}`);

      const user = await User.findByPk(userId);
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }

      // Add credits to user
      user.credits += credits;
      await user.save();

      console.log('Payment processed successfully, new credits:', user.credits);

      // Send a response back to the client
      res.status(200).json({ 
        message: 'Payment processed successfully', 
        credits: user.credits 
      });
    } catch (error) {
      console.error('Error processing payment:', error.message);
      res.status(500).json({ 
        error: 'Failed to process payment.', 
        details: error.message 
      });
    }
  });
}
