import { ApiError } from "@/lib/api-error";
import { authenticationResponseSchema } from "@/schemas/auth.schema";
import type { AuthenticationResult } from "@/types/auth";

export function mapAuthenticationResponse(
  input: unknown,
  fallbackEmail: string,
): AuthenticationResult {
  const parsedResponse = authenticationResponseSchema.safeParse(input);
  if (!parsedResponse.success) {
    throw new ApiError(
      "Format respons authentication dari backend tidak sesuai kontrak.",
      502,
      {},
    );
  }

  const response = parsedResponse.data;
  const attributes = response.data.attributes;
  const relatedUserId = response.data.relationships?.user.data.id;
  const includedUser = response.included.find(
    (item) =>
      item.type === "users" && (!relatedUserId || item.id === relatedUserId),
  );
  const email = includedUser?.attributes.email ?? fallbackEmail;
  const token = response.meta.token;

  return {
    token,
    user: {
      id: includedUser?.id ?? relatedUserId ?? response.data.id,
      email,
      fullName: attributes.full_name,
      phone: attributes.phone,
    },
    applicant: {
      accountId: response.data.id,
      applicantNumber: attributes.registration_number,
      fullName: attributes.full_name,
      email,
      whatsapp: attributes.phone,
      status: "Menunggu Pembayaran",
      registeredAt: attributes.created_at,
    },
  };
}
