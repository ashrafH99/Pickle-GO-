import { Router, Request, Response } from 'express';
import { prisma } from '../lib/prisma';

const router = Router();

// Get venues by location ID
router.get('/:locationId', async (req: Request, res: Response) => {
  try {
    const { locationId } = req.params;
    
    if (!locationId) {
      return res.status(400).json({
        success: false,
        error: { message: 'Location ID is required' }
      });
    }
    
    const venues = await prisma.venue.findMany({
      where: { 
        locationId: locationId as string,
        isActive: true 
      },
      include: {
        location: {
          select: {
            id: true,
            name: true,
            address: true,
            city: true
          }
        },
        courts: {
          where: { isActive: true },
          select: {
            id: true,
            name: true,
            type: true,
            description: true
          }
        }
      },
      orderBy: { name: 'asc' }
    });

    return res.json({
      success: true,
      data: venues
    });
  } catch (error) {
    console.error('Error fetching venues:', error);
    return res.status(500).json({
      success: false,
      error: { message: 'Failed to fetch venues' }
    });
  }
});

export default router; 