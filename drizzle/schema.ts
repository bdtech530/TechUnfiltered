import { sql } from "drizzle-orm";
import { boolean, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

export const registrations = pgTable("registrations", {
  id: uuid("id").defaultRandom().primaryKey(),
  fullName: text("full_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  ageRange: text("age_range").notNull(),
  city: text("city").notNull(),
  institution: text("institution"),
  status: text("status").notNull(),
  interests: text("interests")
    .array()
    .notNull()
    .default(sql`ARRAY[]::text[]`),
  experienceLevel: text("experience_level").notNull(),
  expectations: text("expectations").notNull(),
  hopedOutcome: text("hoped_outcome"),
  attendance: text("attendance").notNull(),
  preferredTimes: text("preferred_times")
    .array()
    .notNull()
    .default(sql`ARRAY[]::text[]`),
  heardFrom: text("heard_from"),
  consent: boolean("consent").notNull().default(false),
  imageConsent: boolean("image_consent").notNull().default(false),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});
