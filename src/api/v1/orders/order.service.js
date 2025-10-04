import prisma from '../../../config/db.js';
import { callApiWithRetry } from '../../../utils/retry.js';


const API_URL = process.env.THIRD_PARTY_API_URL;
const API_TOKEN = process.env.THIRD_PARTY_API_TOKEN;

export const createShipmentService = async (orderData) => {
  
  const shipmentData = {
    shipments: [
      {
        name: orderData.customer_name,
        add: orderData.customer_address_line1,
        pin: orderData.customer_pincode,
        city: orderData.customer_city,
        state: orderData.customer_state,
        country: orderData.customer_country,
        phone: orderData.customer_phone,
        orderid: orderData.order_id,
        payment_mode: orderData.order_type === 'PREPAID' ? 'Prepaid' : 'COD',
        products_desc: orderData.order_items.map(item => item.sku_name).join(', '),
        cod_amount: Number(orderData.cod_amount),
        h: orderData.dimensions.height,
        w: orderData.dimensions.breadth,
        l: orderData.dimensions.length,
        weight: orderData.dimensions.weight / 1000, 
      },
    ],
    pickup_location: {
      name: orderData.pickup_location,
    },
  };

 const form = new URLSearchParams();
  form.append('format', 'json');
  form.append('data', JSON.stringify(shipmentData));

 
  const axiosConfig = {
    method: 'POST',
    url: API_URL,
    headers: {
      'Authorization': `Token ${API_TOKEN}`,
      
    },
    data: form,
  };
 
  console.log('Calling third-party shipment API...');
  const apiResponse = await callApiWithRetry(axiosConfig);

  if (!apiResponse.success || !apiResponse.packages || apiResponse.packages.length === 0) {
    throw new Error(apiResponse.message || 'Failed to create shipment with third-party API.');
  }
  
  const shipmentResult = apiResponse.packages[0];

  console.log('Saving shipment response to the database...');
  const savedShipment = await prisma.shipment.create({
    data: {
      upload_wbn: apiResponse.upload_wbn,
      refnum: shipmentResult.refnum,
      success: shipmentResult.success,
      message: shipmentResult.remarks.join(', '), 
      chargeable_weight: shipmentResult.chargeable_weight,
      courier_name: shipmentResult.courier_name,
      awb_code: shipmentResult.waybill,
      pickup_id: apiResponse.pickup_id,
    },
  });

  return savedShipment;
};