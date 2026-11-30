import { createServerFn } from "@tanstack/react-start";

import { registrationSchema } from "./registration-schema";

export const submitRegistration = createServerFn({ method: "POST" })
  .validator(registrationSchema)
  .handler(async ({ data }) => {
    const [{ getDatabase }, { registrations }] = await Promise.all([
      import("./db.server"),
      import("../../drizzle/schema"),
    ]);

    await getDatabase()
      .insert(registrations)
      .values({
        fullName: data.full_name,
        email: data.email,
        phone: data.phone,
        ageRange: data.age_range,
        city: data.city,
        institution: data.institution || null,
        status: data.status,
        interests: data.interests,
        experienceLevel: data.experience_level,
        expectations: data.expectations,
        hopedOutcome: data.hoped_outcome || null,
        attendance: data.attendance,
        preferredTimes: data.preferred_times,
        heardFrom: data.heard_from || null,
        consent: data.consent,
        imageConsent: data.image_consent,
      });
  });
