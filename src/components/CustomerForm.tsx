// Formulir data pelanggan dengan validasi aksesibel dan contoh pesan kesalahan jelas.

import type { RefObject } from 'react';
import { VALIDATION_LIMITS } from '../config.ts';
import type { OrderFormErrors, OrderFormValues } from '../lib/types.ts';

interface CustomerFormProps {
  values: OrderFormValues;
  errors: OrderFormErrors;
  nameInputRef: RefObject<HTMLInputElement | null>;
  phoneInputRef: RefObject<HTMLInputElement | null>;
  notesInputRef: RefObject<HTMLTextAreaElement | null>;
  onChangeField: (field: keyof OrderFormValues, value: string) => void;
}

export function CustomerForm({
  values,
  errors,
  nameInputRef,
  phoneInputRef,
  notesInputRef,
  onChangeField,
}: CustomerFormProps) {
  return (
    <div id="formulir-pelanggan" className="scroll-mt-24 rounded-2xl border border-neutral-200 bg-white p-6">
      <h2 className="text-lg font-semibold text-neutral-900">
        Data Pemesan
      </h2>
      <p className="mt-1 text-sm text-neutral-600">
        Kami gunakan data ini untuk konfirmasi pesanan lewat WhatsApp.
      </p>

      <div className="mt-4 space-y-4">
        <div>
          <label
            htmlFor="customer_name"
            className="block text-sm font-medium text-neutral-900"
          >
            Nama lengkap
          </label>
          <input
            ref={nameInputRef}
            id="customer_name"
            name="customer_name"
            type="text"
            autoComplete="name"
            placeholder="Contoh: Budi Santoso"
            value={values.customerName}
            onChange={(event) => onChangeField('customerName', event.target.value)}
            aria-invalid={Boolean(errors.customerName)}
            aria-describedby={errors.customerName ? 'customer-name-error' : undefined}
            className={`mt-1.5 min-h-[44px] w-full rounded-xl border bg-white px-3.5 py-2.5 text-base text-neutral-900 placeholder:text-neutral-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 ${
              errors.customerName ? 'border-red-700' : 'border-neutral-200'
            }`}
          />
          {errors.customerName && (
            <p id="customer-name-error" role="alert" className="mt-1.5 text-sm text-red-800">
              {errors.customerName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="customer_phone"
            className="block text-sm font-medium text-neutral-900"
          >
            Nomor WhatsApp
          </label>
          <input
            ref={phoneInputRef}
            id="customer_phone"
            name="customer_phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="Contoh: 081234567890"
            value={values.customerPhone}
            onChange={(event) => onChangeField('customerPhone', event.target.value)}
            aria-invalid={Boolean(errors.customerPhone)}
            aria-describedby={
              errors.customerPhone ? 'customer-phone-error' : 'customer-phone-help'
            }
            className={`mt-1.5 min-h-[44px] w-full rounded-xl border bg-white px-3.5 py-2.5 text-base text-neutral-900 placeholder:text-neutral-500 tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 ${
              errors.customerPhone ? 'border-red-700' : 'border-neutral-200'
            }`}
          />
          {errors.customerPhone ? (
            <p id="customer-phone-error" role="alert" className="mt-1.5 text-sm text-red-800">
              {errors.customerPhone}
            </p>
          ) : (
            <p id="customer-phone-help" className="mt-1.5 text-sm text-neutral-600">
              Bisa diawali 08, +62, atau 62.
            </p>
          )}
        </div>

        <div>
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="notes"
              className="block text-sm font-medium text-neutral-900"
            >
              Catatan kondisi sepatu (opsional)
            </label>
            <span className="text-sm text-neutral-500 tabular-nums">
              {values.notes.length}/{VALIDATION_LIMITS.notesMax}
            </span>
          </div>
          <textarea
            ref={notesInputRef}
            id="notes"
            name="notes"
            rows={3}
            maxLength={VALIDATION_LIMITS.notesMax}
            placeholder="Contoh: Bahan suede, noda lumpur di midsole"
            value={values.notes}
            onChange={(event) => onChangeField('notes', event.target.value)}
            aria-invalid={Boolean(errors.notes)}
            aria-describedby={errors.notes ? 'notes-error' : undefined}
            className={`mt-1.5 w-full rounded-xl border bg-white px-3.5 py-2.5 text-base text-neutral-900 placeholder:text-neutral-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 ${
              errors.notes ? 'border-red-700' : 'border-neutral-200'
            }`}
          />
          {errors.notes && (
            <p id="notes-error" role="alert" className="mt-1.5 text-sm text-red-800">
              {errors.notes}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
