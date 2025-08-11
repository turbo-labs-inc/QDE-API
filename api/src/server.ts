import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import authRouter from './auth/auth.routes';
import { errorHandler } from './middleware/error.middleware';
import { authMiddleware } from './middleware/auth.middleware';
import { organizationRoutes } from './organizations/organization.routes';
import { projectRoutes } from './projects/project.routes';
import { teamMemberRoutes } from './team-members/team-member.routes';
import { milestoneRoutes } from './milestones/milestone.routes';
import { featureRoutes } from './features/feature.routes';
import { workItemRoutes } from './work-items/work-item.routes';
import { workItemTypeRoutes } from './work-item-types/work-item-type.routes';
import { workItemTypeCategoryRoutes } from './work-item-type-categories/work-item-type-category.routes';
import { xpTransferRoutes } from './xp-transfers/xp-transfer.routes';
import { reportingRoutes } from './reporting/reporting.routes';

const app = express();
const PORT = process.env.PORT || 3001;

// Enable CORS before other middleware
const allowedOrigins = [
  'http://localhost:7724',
  'http://localhost:5173',
  'http://localhost:3000',
  process.env.FRONTEND_URL
].filter(Boolean);

app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin (like mobile apps or Postman)
    if (!origin) return callback(null, true);
    
    if (allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
}));

app.use(express.json({ limit: '10mb' }));

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    service: 'ether-api',
    version: '1.0.0',
  });
});

// Auth routes
app.use('/api/auth', authRouter);

// API routes
app.use('/api/organizations', organizationRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/team-members', teamMemberRoutes);
app.use('/api/milestones', milestoneRoutes);
app.use('/api/features', featureRoutes);
app.use('/api/work-items', workItemRoutes);
app.use('/api/work-item-types', workItemTypeRoutes);
app.use('/api/work-item-type-categories', workItemTypeCategoryRoutes);
app.use('/api/xp-transfers', xpTransferRoutes);

// Consolidated reporting routes
app.use('/api/reporting', reportingRoutes);

// Protected routes example
app.get('/api/user', authMiddleware, (req, res) => {
  res.json({ user: req.user });
});

// Catch-all route
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Error handling
app.use(errorHandler);

// Start server
app.listen(Number(PORT), () => {
  console.log(`🚀 API Server is running on http://localhost:${PORT}`);
  console.log(`📡 API endpoints available at http://localhost:${PORT}/api/*`);
});
