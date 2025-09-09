import { Router, Request, Response } from 'express';
import { prisma } from '../lib/prisma';

const router = Router();

// Get courts by venue ID
router.get('/:venueId', async (req: Request, res: Response) => {
  try {
    const { venueId } = req.params;
    
    if (!venueId) {
      return res.status(400).json({
        success: false,
        error: { message: 'Venue ID is required' }
      });
    }
    
    const courts = await prisma.court.findMany({
      where: { 
        venueId: venueId as string,
        isActive: true 
      },
      include: {
        venue: {
          select: {
            id: true,
            name: true,
            location: {
              select: {
                id: true,
                name: true,
                address: true,
                city: true
              }
            }
          }
        },
        pricingRules: {
          where: { isActive: true },
          orderBy: { priority: 'desc' }
        }
      },
      orderBy: { name: 'asc' }
    });

    return res.json({
      success: true,
      data: courts
    });
  } catch (error) {
    console.error('Error fetching courts:', error);
    return res.status(500).json({
      success: false,
      error: { message: 'Failed to fetch courts' }
    });
  }
});

export default router; 