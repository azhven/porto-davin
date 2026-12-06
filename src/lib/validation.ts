export interface ContactFormInput {
  name: string;
  email: string;
  category?: string;
  message: string;
  website?: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<"name" | "email" | "category" | "message", string>>;
  sanitized: {
    name: string;
    email: string;
    category: string;
    message: string;
  };
  isSpam: boolean;
}

export const CONTACT_LIMITS = {
  nameMin: 2,
  nameMax: 100,
  emailMax: 160,
  categoryMax: 80,
  messageMin: 10,
  messageMax: 2000,
} as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function sanitizeTextInput(value: string, preserveNewlines = false): string {
  const withoutTags = value.replace(/<[^>]*>/g, "");
  const withoutControl = withoutTags.replace(
    preserveNewlines ? /[\x00-\x09\x0B-\x1F\x7F]/g : /[\x00-\x1F\x7F]/g,
    "",
  );
  if (preserveNewlines) {
    return withoutControl.replace(/\r\n/g, "\n").trim();
  }
  return withoutControl.replace(/\s+/g, " ").trim();
}

export function validateContactForm(
  raw: Partial<ContactFormInput>,
): ContactValidationResult {
  const safeRaw =
    typeof raw === "object" && raw !== null ? raw : ({} as Partial<ContactFormInput>);

  const isSpam =
    typeof safeRaw.website === "string"
      ? safeRaw.website.trim().length > 0
      : Boolean(safeRaw.website);

  const name = sanitizeTextInput(
    typeof safeRaw.name === "string" ? safeRaw.name : "",
  );
  const email = sanitizeTextInput(
    typeof safeRaw.email === "string" ? safeRaw.email : "",
  ).toLowerCase();
  const category = sanitizeTextInput(
    typeof safeRaw.category === "string" ? safeRaw.category : "",
  );
  const message = sanitizeTextInput(
    typeof safeRaw.message === "string" ? safeRaw.message : "",
    true,
  );

  const errors: ContactValidationResult["errors"] = {};

  if (!name) {
    errors.name = "Please enter your name.";
  } else if (name.length < CONTACT_LIMITS.nameMin) {
    errors.name = `Name must be at least ${CONTACT_LIMITS.nameMin} characters.`;
  } else if (name.length > CONTACT_LIMITS.nameMax) {
    errors.name = `Name cannot exceed ${CONTACT_LIMITS.nameMax} characters.`;
  }

  if (!email) {
    errors.email = "Please enter your email address.";
  } else if (email.length > CONTACT_LIMITS.emailMax || !EMAIL_PATTERN.test(email)) {
    errors.email = "Please provide a valid email address.";
  }

  if (category.length > CONTACT_LIMITS.categoryMax) {
    errors.category = `Category cannot exceed ${CONTACT_LIMITS.categoryMax} characters.`;
  }

  if (!message) {
    errors.message = "Please write a message before sending.";
  } else if (message.length < CONTACT_LIMITS.messageMin) {
    errors.message = `Message must be at least ${CONTACT_LIMITS.messageMin} characters.`;
  } else if (message.length > CONTACT_LIMITS.messageMax) {
    errors.message = `Message cannot exceed ${CONTACT_LIMITS.messageMax} characters.`;
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    sanitized: { name, email, category, message },
    isSpam,
  };
}
