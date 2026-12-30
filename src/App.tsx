// Komponen utama aplikasi Custom Sneaker Cleaning & Restoration.

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CustomerForm } from './components/CustomerForm.tsx';
import { Header } from './components/Header.tsx';
import { MobileBottomBar } from './components/MobileBottomBar.tsx';
import { OrderHistory } from './components/OrderHistory.tsx';
import {
  PriceSummary,
  type SubmittedOrderReceipt,
} from './components/PriceSummary.tsx';
import { ServiceSelector } from './components/ServiceSelector.tsx';
import { APP_NAME, type OrderStatus, type ServiceCode } from './config.ts';
import {
  createOrder,
  fetchOrders,
  updateOrderStatus,
} from './lib/ordersApi.ts';
import { calculateOrderPrice } from './lib/pricing.ts';
import { isSupabaseConfigured } from './lib/supabase.ts';
import type {
  OrderFormErrors,
  OrderFormField,
  OrderFormValues,
  OrderRecord,
} from './lib/types.ts';
import { validateOrderForm } from './lib/validation.ts';
import { buildWhatsAppMessage, buildWhatsAppUrl } from './lib/whatsapp.ts';

export default function App() {
  const [selectedServiceCode, setSelectedServiceCode] =
    useState<ServiceCode>('deep_clean');
  const [isExpress, setIsExpress] = useState(false);
  const [quantity, setQuantity] = useState(1);

  const [formValues, setFormValues] = useState<OrderFormValues>({
    customerName: '',
    customerPhone: '',
    notes: '',
  });
  const [formErrors, setFormErrors] = useState<OrderFormErrors>({});

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<SubmittedOrderReceipt | null>(null);

  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [isLoadingOrders, setIsLoadingOrders] = useState(false);
  const [loadOrdersError, setLoadOrdersError] = useState<string | null>(null);
  const [updatingOrderId, setUpdatingOrderId] = useState<string | null>(null);
  const [statusUpdateError, setStatusUpdateError] = useState<string | null>(null);

  const quantityInputRef = useRef<HTMLInputElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const phoneInputRef = useRef<HTMLInputElement>(null);
  const notesInputRef = useRef<HTMLTextAreaElement>(null);

  const price = useMemo(
    () => calculateOrderPrice(selectedServiceCode, quantity, isExpress),
    [selectedServiceCode, quantity, isExpress]
  );

  const loadOrders = useCallback(async () => {
    if (!isSupabaseConfigured) {
      return;
    }

    setIsLoadingOrders(true);
    setLoadOrdersError(null);
    try {
      const records = await fetchOrders();
      setOrders(records);
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : 'Gagal memuat riwayat pesanan dari Supabase.';
      setLoadOrdersError(message);
    } finally {
      setIsLoadingOrders(false);
    }
  }, []);

  useEffect(() => {
    void loadOrders();
  }, [loadOrders]);

  const focusField = (field: OrderFormField) => {
    const map = {
      quantity: quantityInputRef.current,
      customerName: nameInputRef.current,
      customerPhone: phoneInputRef.current,
      notes: notesInputRef.current,
    };
    const element = map[field];
    if (element) {
      element.focus();
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleJumpToOrder = () => {
    const section = document.getElementById('formulir-pelanggan');
    section?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.setTimeout(() => nameInputRef.current?.focus(), 250);
  };

  const handleChangeField = (field: keyof OrderFormValues, value: string) => {
    setFormValues((prev) => ({ ...prev, [field]: value }));
    if (formErrors[field]) {
      setFormErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (submitError) {
      setSubmitError(null);
    }
  };

  const handleChangeQuantity = (value: number) => {
    setQuantity(value);
    if (formErrors.quantity) {
      setFormErrors((prev) => {
        const next = { ...prev };
        delete next.quantity;
        return next;
      });
    }
  };

  const handleSubmitOrder = async () => {
    if (isSubmitting) {
      return;
    }

    setSubmitError(null);
    setReceipt(null);

    const validation = validateOrderForm(formValues, quantity);
    setFormErrors(validation.errors);

    if (!validation.isValid) {
      if (validation.firstErrorField) {
        focusField(validation.firstErrorField);
      }
      return;
    }

    const finalPrice = calculateOrderPrice(
      selectedServiceCode,
      validation.sanitized.quantity,
      isExpress
    );

    setIsSubmitting(true);
    try {
      const savedOrder = await createOrder({
        customer_name: validation.sanitized.customerName,
        customer_phone: validation.sanitized.customerPhone,
        service_code: finalPrice.serviceCode,
        service_name: finalPrice.serviceName,
        is_express: finalPrice.isExpress,
        quantity: finalPrice.quantity,
        unit_price: finalPrice.unitPrice,
        express_fee: finalPrice.expressFee,
        total_price: finalPrice.totalPrice,
        notes: validation.sanitized.notes,
      });

      const whatsAppMessage = buildWhatsAppMessage(
        savedOrder,
        finalPrice.estimatedDuration
      );
      const whatsAppUrl = buildWhatsAppUrl(whatsAppMessage);

      const popupWindow = window.open(
        whatsAppUrl,
        '_blank',
        'noopener,noreferrer'
      );

      setReceipt({
        orderId: savedOrder.id,
        totalPrice: savedOrder.total_price,
        whatsAppUrl,
        whatsAppMessage,
        popupBlocked: !popupWindow,
      });

      setOrders((prev) => [savedOrder, ...prev]);
      setFormValues((prev) => ({ ...prev, notes: '' }));
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : 'Pesanan gagal disimpan ke Supabase. Data isian kamu tetap aman.';
      setSubmitError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChangeOrderStatus = async (
    orderId: string,
    nextStatus: OrderStatus
  ) => {
    const previousOrder = orders.find((item) => item.id === orderId);
    if (!previousOrder || previousOrder.status === nextStatus) {
      return;
    }

    setStatusUpdateError(null);
    setUpdatingOrderId(orderId);
    setOrders((prev) =>
      prev.map((item) =>
        item.id === orderId ? { ...item, status: nextStatus } : item
      )
    );

    try {
      const updated = await updateOrderStatus(orderId, nextStatus);
      setOrders((prev) =>
        prev.map((item) => (item.id === orderId ? updated : item))
      );
    } catch (error) {
      setOrders((prev) =>
        prev.map((item) => (item.id === orderId ? previousOrder : item))
      );
      const message =
        error instanceof Error
          ? error.message
          : 'Gagal memperbarui status pesanan. Status dikembalikan ke nilai semula.';
      setStatusUpdateError(message);
    } finally {
      setUpdatingOrderId(null);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900">
      <Header onJumpToOrder={handleJumpToOrder} />

      <main className="mx-auto max-w-5xl px-4 sm:px-6">
        <section
          id="kalkulator"
          aria-labelledby="judul-halaman"
          className="scroll-mt-24 pt-6 sm:pt-10"
        >
          <div className="max-w-2xl">
            <h1
              id="judul-halaman"
              className="text-2xl font-semibold tracking-tight text-neutral-900 text-balance sm:text-3xl"
            >
              Kalkulator {APP_NAME}
            </h1>
            <p className="mt-2 text-base text-neutral-600">
              Hitung estimasi cuci sepatu dan kirim rincian pesanan langsung lewat WhatsApp.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-7">
              <ServiceSelector
                selectedServiceCode={selectedServiceCode}
                isExpress={isExpress}
                quantity={quantity}
                quantityError={formErrors.quantity}
                quantityInputRef={quantityInputRef}
                onSelectService={setSelectedServiceCode}
                onToggleExpress={setIsExpress}
                onChangeQuantity={handleChangeQuantity}
              />

              <CustomerForm
                values={formValues}
                errors={formErrors}
                nameInputRef={nameInputRef}
                phoneInputRef={phoneInputRef}
                notesInputRef={notesInputRef}
                onChangeField={handleChangeField}
              />
            </div>

            <div className="lg:col-span-5">
              <PriceSummary
                price={price}
                isSubmitting={isSubmitting}
                isSupabaseConfigured={isSupabaseConfigured}
                submitError={submitError}
                receipt={receipt}
                onSubmitOrder={() => void handleSubmitOrder()}
              />
            </div>
          </div>
        </section>

        <OrderHistory
          orders={orders}
          isConfigured={isSupabaseConfigured}
          isLoading={isLoadingOrders}
          loadError={loadOrdersError}
          updatingOrderId={updatingOrderId}
          statusUpdateError={statusUpdateError}
          onRefresh={() => void loadOrders()}
          onChangeStatus={handleChangeOrderStatus}
        />
      </main>

      <MobileBottomBar
        totalPrice={price.totalPrice}
        isSubmitting={isSubmitting}
        onSubmitOrder={() => void handleSubmitOrder()}
      />
    </div>
  );
}
