import { createShipmentService } from './order.service.js';

export const createOrderController = async (req, res) => {
  try {
    const orderData = req.body;
    
   
    const result = await createShipmentService(orderData);
    
    res.status(201).json({
      success: true,
      message: 'Shipment created and saved successfully!',
      data: result,
    });
  } catch (error) {
    console.error('Error in createOrderController:', error.message);
    res.status(500).json({
      success: false,
      message: 'Failed to create shipment.',
      error: error.message,
    });
  }
};