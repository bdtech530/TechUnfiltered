import { createServerFn } from "@tanstack/react-start";
import { desc } from "drizzle-orm";
import { z } from "zod";

export const getAdminSession = createServerFn({ method: "GET" }).handler(
  async () => {
    const { hasAdminSession, isAdminConfigured } =
      await import("./admin-auth.server");
    return {
      configured: isAdminConfigured(),
      authenticated: hasAdminSession(),
    };
  },
);

export const loginAdmin = createServerFn({ method: "POST" })
  .validator(z.object({ password: z.string().min(1).max(256) }))
  .handler(async ({ data }) => {
    const { createAdminSession, isAdminConfigured, verifyAdminPassword } =
      await import("./admin-auth.server");
    if (!isAdminConfigured())
      return { success: false as const, reason: "not-configured" as const };
    if (!verifyAdminPassword(data.password)) {
      return { success: false as const, reason: "invalid-password" as const };
    }

    createAdminSession();
    return { success: true as const };
  });

export const logoutAdmin = createServerFn({ method: "POST" }).handler(
  async () => {
    const { clearAdminSession } = await import("./admin-auth.server");
    clearAdminSession();
    return { success: true };
  },
);

export const getRegistrations = createServerFn({ method: "GET" }).handler(
  async () => {
    const { hasAdminSession } = await import("./admin-auth.server");
    if (!hasAdminSession()) {
      throw new Error("You must be signed in to view registrations.");
    }

    const [{ getDatabase }, { registrations }] = await Promise.all([
      import("./db.server"),
      import("../../drizzle/schema"),
    ]);

    return getDatabase()
      .select()
      .from(registrations)
      .orderBy(desc(registrations.createdAt));
  },
);
