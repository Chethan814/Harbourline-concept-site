"use server";

export type InquiryState = {
  status: "idle" | "success" | "error";
  message?: string;
  name?: string;
};

export async function submitInquiry(
  _prevState: InquiryState,
  formData: FormData
): Promise<InquiryState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const eventDate = String(formData.get("eventDate") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  if (!name || !email || !message) {
    return {
      status: "error",
      message: "Please fill in your name, email address, and message.",
    };
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return {
      status: "error",
      message: "Please enter a valid email address.",
    };
  }

  console.log("[Harbourline inquiry]", {
    name,
    email,
    eventDate: eventDate || "Not specified",
    message,
    submittedAt: new Date().toISOString(),
  });

  return {
    status: "success",
    name,
  };
}
