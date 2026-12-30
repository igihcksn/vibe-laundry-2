// Rumus murni perhitungan harga layanan cuci sepatu dalam Rupiah bilangan bulat.

import { EXPRESS_ADDON, QUANTITY_LIMITS, SERVICES, type ServiceCode } from '../config.ts';

export interface PriceCalculationResult {
  serviceCode: ServiceCode;
  serviceName: string;
  quantity: number;
  unitPrice: number;
  isExpress: boolean;
  expressFee: number;
  serviceSubtotal: number;
  expressSubtotal: number;
  totalPrice: number;
  estimatedDuration: string;
}

/**
 * Menghitung rincian harga berdasarkan paket, status Express, dan jumlah pasang sepatu.
 */
export function calculateOrderPrice(
  serviceCode: ServiceCode,
  quantity: number,
  isExpress: boolean
): PriceCalculationResult {
  const selectedService = SERVICES.find((service) => service.code === serviceCode) ?? SERVICES[0];

  const safeQuantity = Number.isInteger(quantity)
    ? Math.min(QUANTITY_LIMITS.max, Math.max(QUANTITY_LIMITS.min, quantity))
    : QUANTITY_LIMITS.min;

  const unitPrice = Math.round(selectedService.price);
  const expressFee = isExpress ? Math.round(EXPRESS_ADDON.price) : 0;
  const serviceSubtotal = unitPrice * safeQuantity;
  const expressSubtotal = expressFee * safeQuantity;
  const totalPrice = (unitPrice + expressFee) * safeQuantity;
  const estimatedDuration = isExpress
    ? EXPRESS_ADDON.estimatedDuration
    : selectedService.estimatedDuration;

  return {
    serviceCode: selectedService.code,
    serviceName: selectedService.name,
    quantity: safeQuantity,
    unitPrice,
    isExpress,
    expressFee,
    serviceSubtotal,
    expressSubtotal,
    totalPrice,
    estimatedDuration,
  };
}
