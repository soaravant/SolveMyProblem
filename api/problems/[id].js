import { authenticateToken } from '../../middleware/auth';
import Problem from '../../models/Problem';

export default async function handler(req, res) {
  const { id } = req.query;

  if (req.method === 'GET') {
    // Apply authentication middleware
    authenticateToken(req, res, async () => {
      try {
        const problem = await Problem.findByPk(id);

        if (!problem) {
          return res.status(404).json({ message: 'Problem not found' });
        }

        // Ensure the problem belongs to the authenticated user
        if (problem.userId !== req.user.userId) {
          return res.status(403).json({ message: 'Forbidden' });
        }

        res.status(200).json({ problem });
      } catch (error) {
        console.error('Error retrieving problem:', error);
        res.status(500).json({ message: 'Server error' });
      }
    });
  } else if (req.method === 'DELETE') {
    // Apply authentication middleware
    authenticateToken(req, res, async () => {
      try {
        const problem = await Problem.findByPk(id);

        if (!problem) {
          return res.status(404).json({ message: 'Problem not found' });
        }

        // Ensure the problem belongs to the authenticated user
        if (problem.userId !== req.user.userId) {
          return res.status(403).json({ message: 'Forbidden' });
        }

        await problem.destroy();
        res.status(200).json({ message: 'Problem deleted successfully' });
      } catch (error) {
        console.error('Error deleting problem:', error);
        res.status(500).json({ message: 'Server error' });
      }
    });
  } else {
    res.status(405).json({ message: 'Method not allowed' });
  }
}
