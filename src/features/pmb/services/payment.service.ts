import {
  paymentMethodsMock,
  virtualAccountPrefixes,
} from "@/features/pmb/mocks/payment.mock";
import { isPmbMockMode } from "@/features/pmb/services/pmb.service";
import type {
  GenerateVirtualAccountPayload,
  PaymentMethod,
  PaymentReceipt,
  SimulatePaymentPayload,
  VirtualAccount,
} from "@/features/pmb/types/payment.types";
import api from "@/lib/axios";
import {
  normalizeCollection,
  normalizeSingle,
  type JsonApiCollectionDocument,
  type JsonApiResource,
  type JsonApiSingleDocument,
} from "@/lib/json-api";

const CREATE_VA_DELAY = 1_400;
const PAYMENT_DELAY = 1_800;

export function getPaymentMethodsMockData() {
  return paymentMethodsMock;
}

export async function getPaymentMethods(): Promise<PaymentMethod[]> {
  if (isPmbMockMode()) {
    return getPaymentMethodsMockData();
  }

  const response = await api.get<
    JsonApiCollectionDocument<JsonApiResource<PaymentMethod>>
  >("/pmb/payment-methods");
  return normalizeCollection(response.data);
}

export async function generateVirtualAccount(
  payload: GenerateVirtualAccountPayload,
): Promise<VirtualAccount> {
  if (isPmbMockMode()) {
    await new Promise((resolve) => setTimeout(resolve, CREATE_VA_DELAY));
    const method = paymentMethodsMock.find(
      (item) => item.id === payload.bankId,
    );
    const accountDigits = payload.accountId.replace(/\D/g, "").slice(-9);
    const generatedAt = new Date();
    const expiresAt = new Date(generatedAt.getTime() + 24 * 60 * 60 * 1000);

    return {
      number: `${virtualAccountPrefixes[payload.bankId]}${accountDigits}`,
      bankId: payload.bankId,
      bankName: method?.shortName ?? payload.bankId.toUpperCase(),
      amount: payload.amount,
      generatedAt: generatedAt.toISOString(),
      expiresAt: expiresAt.toISOString(),
      status: "active",
    };
  }

  const response = await api.post<
    JsonApiSingleDocument<JsonApiResource<VirtualAccount>>
  >(
    "/pmb/camaba/payments/virtual-account",
    payload,
  );
  const virtualAccount = normalizeSingle(response.data);
  if (!virtualAccount) {
    throw new Error("Virtual Account tidak ditemukan pada respons backend.");
  }
  return virtualAccount;
}

export async function simulateSuccessfulPayment(
  payload: SimulatePaymentPayload,
): Promise<PaymentReceipt> {
  if (isPmbMockMode()) {
    await new Promise((resolve) => setTimeout(resolve, PAYMENT_DELAY));
    const paidAt = new Date();

    return {
      referenceNumber: `PAY-${paidAt.getFullYear()}-${paidAt.getTime().toString().slice(-10)}`,
      bankId: payload.virtualAccount.bankId,
      bankName: payload.virtualAccount.bankName,
      paidAt: paidAt.toISOString(),
    };
  }

  const response = await api.post<
    JsonApiSingleDocument<JsonApiResource<PaymentReceipt>>
  >(
    "/pmb/camaba/payments/simulate-success",
    payload,
  );
  const receipt = normalizeSingle(response.data);
  if (!receipt) {
    throw new Error("Bukti pembayaran tidak ditemukan pada respons backend.");
  }
  return receipt;
}
