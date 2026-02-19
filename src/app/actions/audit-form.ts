"use server";

export interface AuditFormState {
  success: boolean;
  error: string | null;
}

export async function submitAuditForm(
  _prev: AuditFormState,
  formData: FormData
): Promise<AuditFormState> {
  const data = {
    businessName: formData.get("businessName") as string,
    name: formData.get("name") as string,
    phone: formData.get("phone") as string,
    website: formData.get("website") as string,
  };

  // Validate required fields
  if (!data.businessName || !data.name || !data.phone) {
    return { success: false, error: "Please fill in all required fields." };
  }

  // Mock submission — replace with real API call later
  console.log("Audit form submitted:", data);

  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 1500));

  return { success: true, error: null };
}
