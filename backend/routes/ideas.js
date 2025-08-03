import express from 'express';
import { db } from '../database/init.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Get all ideas for a user
router.get('/', authenticateToken, (req, res) => {
  const userId = req.user.userId;
  
  db.all(`
    SELECT i.*, c.name as category_name 
    FROM ideas i 
    LEFT JOIN categories c ON i.category_id = c.id 
    WHERE i.user_id = ? 
    ORDER BY i.created_at DESC
  `, [userId], (err, ideas) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(ideas);
  });
});

// Get single idea
router.get('/:id', authenticateToken, (req, res) => {
  const { id } = req.params;
  const userId = req.user.userId;

  db.get(`
    SELECT i.*, c.name as category_name 
    FROM ideas i 
    LEFT JOIN categories c ON i.category_id = c.id 
    WHERE i.id = ? AND i.user_id = ?
  `, [id, userId], (err, idea) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    
    if (!idea) {
      return res.status(404).json({ error: 'Idea not found' });
    }
    
    res.json(idea);
  });
});

// Create new idea
router.post('/', authenticateToken, (req, res) => {
  const { title, description, category_id } = req.body;
  const userId = req.user.userId;

  if (!title || !description) {
    return res.status(400).json({ error: 'Title and description are required' });
  }

  db.run(
    'INSERT INTO ideas (title, description, category_id, user_id) VALUES (?, ?, ?, ?)',
    [title, description, category_id, userId],
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Failed to create idea' });
      }

      // Get the created idea with category name
      db.get(`
        SELECT i.*, c.name as category_name 
        FROM ideas i 
        LEFT JOIN categories c ON i.category_id = c.id 
        WHERE i.id = ?
      `, [this.lastID], (err, idea) => {
        if (err) {
          return res.status(500).json({ error: 'Database error' });
        }
        
        res.status(201).json({
          message: 'Idea created successfully',
          idea
        });
      });
    }
  );
});

// Update idea
router.put('/:id', authenticateToken, (req, res) => {
  const { id } = req.params;
  const { title, description, category_id } = req.body;
  const userId = req.user.userId;

  db.run(
    'UPDATE ideas SET title = ?, description = ?, category_id = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ? AND user_id = ?',
    [title, description, category_id, id, userId],
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Failed to update idea' });
      }

      if (this.changes === 0) {
        return res.status(404).json({ error: 'Idea not found' });
      }

      // Get updated idea
      db.get(`
        SELECT i.*, c.name as category_name 
        FROM ideas i 
        LEFT JOIN categories c ON i.category_id = c.id 
        WHERE i.id = ?
      `, [id], (err, idea) => {
        if (err) {
          return res.status(500).json({ error: 'Database error' });
        }
        
        res.json({
          message: 'Idea updated successfully',
          idea
        });
      });
    }
  );
});

// Delete idea
router.delete('/:id', authenticateToken, (req, res) => {
  const { id } = req.params;
  const userId = req.user.userId;

  db.run('DELETE FROM ideas WHERE id = ? AND user_id = ?', [id, userId], function(err) {
    if (err) {
      return res.status(500).json({ error: 'Failed to delete idea' });
    }

    if (this.changes === 0) {
      return res.status(404).json({ error: 'Idea not found' });
    }

    res.json({ message: 'Idea deleted successfully' });
  });
});

// Admin: Get all ideas
router.get('/admin/all', authenticateToken, (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Access denied' });
  }

  db.all(`
    SELECT i.*, c.name as category_name, u.name as user_name, u.email as user_email, u.role as user_role
    FROM ideas i 
    LEFT JOIN categories c ON i.category_id = c.id 
    LEFT JOIN users u ON i.user_id = u.id
    ORDER BY i.created_at DESC
  `, (err, ideas) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(ideas);
  });
});

// Admin: Update idea status
router.put('/admin/:id/status', authenticateToken, (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Access denied' });
  }

  const { id } = req.params;
  const { status } = req.body;

  db.run(
    'UPDATE ideas SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
    [status, id],
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Failed to update status' });
      }

      if (this.changes === 0) {
        return res.status(404).json({ error: 'Idea not found' });
      }

      res.json({ message: 'Status updated successfully' });
    }
  );
});

// Admin: Update any idea
router.put('/admin/:id', authenticateToken, (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Access denied' });
  }

  const { id } = req.params;
  const { title, description, category_id, status } = req.body;

  db.run(
    'UPDATE ideas SET title = ?, description = ?, category_id = ?, status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
    [title, description, category_id, status, id],
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Failed to update idea' });
      }

      if (this.changes === 0) {
        return res.status(404).json({ error: 'Idea not found' });
      }

      // Get updated idea with details
      db.get(`
        SELECT i.*, c.name as category_name, u.name as user_name, u.email as user_email, u.role as user_role
        FROM ideas i 
        LEFT JOIN categories c ON i.category_id = c.id 
        LEFT JOIN users u ON i.user_id = u.id
        WHERE i.id = ?
      `, [id], (err, idea) => {
        if (err) {
          return res.status(500).json({ error: 'Database error' });
        }
        
        res.json({
          message: 'Idea updated successfully',
          idea
        });
      });
    }
  );
});

// Admin: Delete any idea
router.delete('/admin/:id', authenticateToken, (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Access denied' });
  }

  const { id } = req.params;

  db.run('DELETE FROM ideas WHERE id = ?', [id], function(err) {
    if (err) {
      return res.status(500).json({ error: 'Failed to delete idea' });
    }

    if (this.changes === 0) {
      return res.status(404).json({ error: 'Idea not found' });
    }

    res.json({ message: 'Idea deleted successfully' });
  });
});

// Admin: Get statistics
router.get('/admin/stats', authenticateToken, (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Access denied' });
  }

  const queries = [
    'SELECT COUNT(*) as total FROM ideas',
    'SELECT COUNT(*) as pending FROM ideas WHERE status = "pending"',
    'SELECT COUNT(*) as approved FROM ideas WHERE status = "approved"',
    'SELECT COUNT(*) as rejected FROM ideas WHERE status = "rejected"',
    'SELECT COUNT(*) as users FROM users WHERE role != "admin"'
  ];

  Promise.all(queries.map(query => 
    new Promise((resolve, reject) => {
      db.get(query, (err, result) => {
        if (err) reject(err);
        else resolve(result);
      });
    })
  )).then(results => {
    res.json({
      totalIdeas: results[0].total,
      pendingIdeas: results[1].pending,
      approvedIdeas: results[2].approved,
      rejectedIdeas: results[3].rejected,
      totalUsers: results[4].users
    });
  }).catch(err => {
    res.status(500).json({ error: 'Failed to get statistics' });
  });
});
export default router;