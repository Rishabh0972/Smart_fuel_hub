export interface Bill {

  invoiceNo: string;

  date: string;

  createdAt: string;

  time: string;

  vehicleNumber: string;

  customerName: string;

  fuelType: string;

  quantity: number;

  price: number;

  subtotal: number;

  gst: number;

  discount: number;

  total: number;

  status: string;

}