import { Router, Request, Response } from 'express';
import { prisma } from '../lib/prisma';

const router = Router();

// Get all locations
router.get('/', async (req: Request, res: Response) => {
  try {
    const locations = await prisma.location.findMany({
      where: { isActive: true },
      include: {
        venues: {
          where: { isActive: true },
          select: {
            id: true,
            name: true,
            description: true
          }
        }
      },
      orderBy: { name: 'asc' }
    });

    return res.json({
      success: true,
      data: locations
    });
  } catch (error) {
    console.error('Error fetching locations:', error);
    return res.status(500).json({
      success: false,
      error: { message: 'Failed to fetch locations' }
    });
  }
});

// Get location by ID
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    if (!id) {
      return res.status(400).json({
        success: false,
        error: { message: 'Location ID is required' }
      });
    }
    
    const location = await prisma.location.findUnique({
      where: { id: id as string },
      include: {
        venues: {
          where: { isActive: true },
          include: {
            courts: {
              where: { isActive: true },
              select: {
                id: true,
                name: true,
                type: true
              }
            }
          }
        }
      }
    });

    if (!location) {
      return res.status(404).json({
        success: false,
        error: { message: 'Location not found' }
      });
    }

    return res.json({
      success: true,
      data: location
    });
  } catch (error) {
    console.error('Error fetching location:', error);
    return res.status(500).json({
      success: false,
      error: { message: 'Failed to fetch location' }
    });
  }
});

export default router; 