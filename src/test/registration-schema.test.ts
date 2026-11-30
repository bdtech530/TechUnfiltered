import { describe, expect, it } from "vitest";

import { registrationSchema } from "@/lib/registration-schema";

const validRegistration = {
  full_name: "Alex Example",
  email: "alex@example.com",
  phone: "+237 600 000 000",
  age_range: "19–24",
  city: "Buea",
  institution: "",
  status: "University student",
  interests: ["Software development"],
  experience_level: "Complete beginner",
  expectations: "I want to learn about tech careers.",
  hoped_outcome: "",
  attendance: "Yes, I'll be there",
  preferred_times: [],
  heard_from: "",
  consent: true,
  image_consent: true,
};

describe("registrationSchema", () => {
  it("accepts a valid registration", () => {
    expect(registrationSchema.safeParse(validRegistration).success).toBe(true);
  });

  it("rejects submissions without both required consents", () => {
    expect(
      registrationSchema.safeParse({
        ...validRegistration,
        image_consent: false,
      }).success,
    ).toBe(false);
  });

  it("bounds selection arrays when the server is called directly", () => {
    expect(
      registrationSchema.safeParse({
        ...validRegistration,
        interests: Array.from({ length: 9 }, (_, index) => `Interest ${index}`),
      }).success,
    ).toBe(false);
  });
});
