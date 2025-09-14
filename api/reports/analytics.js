import { authenticateToken } from '../../middleware/auth';
import Problem from '../../models/Problem';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  // Apply authentication middleware
  authenticateToken(req, res, async () => {
    try {
      const totalProblems = await Problem.count();
      const solvedProblems = await Problem.count({ where: { status: 'solved' } });
      const failedProblems = await Problem.count({ where: { status: 'failed' } });
      const pendingProblems = await Problem.count({ where: { status: 'pending' } });

      const analytics = {
        totalProblems,
        solvedProblems,
        failedProblems,
        pendingProblems,
      };

      res.status(200).json({ analytics });
    } catch (error) {
      console.error('Error fetching analytics:', error);
      res.status(500).json({ 
        message: 'Failed to fetch analytics', 
        details: error.message 
      });
    }
  });
}
