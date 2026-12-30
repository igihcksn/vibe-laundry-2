// Aturan validasi formulir pesanan dan pesan kesalahan berbahasa Indonesia.

import { QUANTITY_LIMITS, VALIDATION_LIMITS } from '../config.ts';
import { normalizeIndonesianPhone } from './format.ts';
import type { OrderFormErrors, OrderFormField, OrderFormValues } from './types.ts';

export interface ValidationResult {
  isValid: boolean;
  errors: OrderFormErrors;
  firstErrorField: OrderFormField | null;
  sanitized: {
    customerName: string;
    customerPhone: string;
    notes: string;
    quantity: number;
  };
}

/**
 * Memvalidasi nama pelanggan, nomor WhatsApp Indonesia, jumlah pasang, dan catatan opsional.
 */
export function validateOrderForm(
  values: OrderFormValues,
  quantity: number
): ValidationResult {
  const errors: OrderFormErrors = {};
  const trimmedName = values.customerName.trim().replace(/\s+/g, ' ');
  const normalizedPhone = normalizeIndonesianPhone(values.customerPhone);
  const trimmedNotes = values.notes.trim();

  if (trimmedName.length < VALIDATION_LIMITS.nameMin) {
    errors.customerName =
      'Isi nama lengkap minimal 2 karakter, contoh: Budi Santoso.';
  } else if (trimmedName.length > VALIDATION_LIMITS.nameMax) {
    errors.customerName =
      'Nama lengkap maksimal 120 karakter, contoh: Budi Santoso.';
  }

  if (
    !normalizedPhone ||
    normalizedPhone.length < VALIDATION_LIMITS.phoneDigitsMin ||
    normalizedPhone.length > VALIDATION_LIMITS.phoneDigitsMax
  ) {
    errors.customerPhone =
      'Masukkan nomor WhatsApp Indonesia yang valid, contoh: 081234567890.';
  }

  if (
    !Number.isInteger(quantity) ||
    quantity < QUANTITY_LIMITS.min ||
    quantity > QUANTITY_LIMITS.max
  ) {
    errors.quantity =
      `Masukkan jumlah pasang antara ${QUANTITY_LIMITS.min} sampai ${QUANTITY_LIMITS.max}.`;
  }

  if (trimmedNotes.length > VALIDATION_LIMITS.notesMax) {
    errors.notes =
      `Catatan maksimal ${VALIDATION_LIMITS.notesMax} karakter.`;
  }

  const orderedFields: OrderFormField[] = [
    'quantity',
    'customerName',
    'customerPhone',
    'notes',
  ];
  const firstErrorField = orderedFields.find((field) => Boolean(errors[field])) ?? null;

  return {
    isValid: firstErrorField === null,
    errors,
    firstErrorField,
    sanitized: {
      customerName: trimmedName,
      customerPhone: normalizedPhone,
      notes: trimmedNotes,
      quantity,
    },
  };
}
