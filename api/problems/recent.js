import { authenticateToken } from '../../middleware/auth';
import Problem from '../../models/Problem';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  // Apply authentication middleware
  authenticateToken(req, res, async () => {
    try {
      if (!req.user || !req.user.userId) {
        return res.status(401).json({ message: 'Unauthorized' });
      }

      const recentProblems = await Problem.findAll({
        where: { userId: req.user.userId },
        order: [['createdAt', 'DESC']],
        limit: 10,
      });

      res.json({ submissions: recentProblems });
    } catch (error) {
      console.error('Error fetching recent problems:', error);
      res.status(500).json({ message: 'Server error' });
    }
  });
}
