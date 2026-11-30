import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  getAdminSession,
  getRegistrations,
  loginAdmin,
  logoutAdmin,
} from "@/lib/admin-functions";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Registration admin — Tech Unfiltered" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminPage,
});

type SessionState = "checking" | "not-configured" | "signed-out" | "signed-in";
type Registration = Awaited<ReturnType<typeof getRegistrations>>[number];

function AdminPage() {
  const [session, setSession] = useState<SessionState>("checking");
  const [password, setPassword] = useState("");
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [loadingRows, setLoadingRows] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function loadRegistrations() {
    setLoadingRows(true);
    setError("");
    try {
      setRegistrations(await getRegistrations());
    } catch (loadError) {
      console.error("[Admin] Failed to load registrations", loadError);
      setError("Could not load registrations. Please sign in again or retry.");
    } finally {
      setLoadingRows(false);
    }
  }

  useEffect(() => {
    let active = true;
    void getAdminSession()
      .then(async (result) => {
        if (!active) return;
        if (!result.configured) {
          setSession("not-configured");
          return;
        }
        if (!result.authenticated) {
          setSession("signed-out");
          return;
        }
        setSession("signed-in");
        await loadRegistrations();
      })
      .catch((sessionError) => {
        console.error("[Admin] Failed to check admin session", sessionError);
        if (active) {
          setSession("signed-out");
          setError("Could not connect to the admin service. Please retry.");
        }
      });

    return () => {
      active = false;
    };
  }, []);

  async function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const result = await loginAdmin({ data: { password } });
      if (!result.success) {
        setError(
          result.reason === "not-configured"
            ? "Admin access is not configured on the server."
            : "The password is incorrect.",
        );
        return;
      }

      setPassword("");
      setSession("signed-in");
      await loadRegistrations();
    } catch (loginError) {
      console.error("[Admin] Sign-in failed", loginError);
      setError("Could not sign in. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  async function signOut() {
    setBusy(true);
    setError("");
    try {
      await logoutAdmin();
      setRegistrations([]);
      setSession("signed-out");
    } catch (logoutError) {
      console.error("[Admin] Sign-out failed", logoutError);
      setError("Could not sign out. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="min-h-screen bg-background px-4 py-10 text-foreground sm:px-6">
      <div className="mx-auto max-w-5xl">
        <header className="mb-8">
          <a
            href="/"
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            ← Tech Unfiltered
          </a>
          <h1 className="mt-4 font-display text-3xl font-bold">
            Registration admin
          </h1>
          <p className="mt-2 text-muted-foreground">
            Private access to event registration details.
          </p>
        </header>

        {session === "checking" && (
          <p role="status" className="text-muted-foreground">
            Checking admin access…
          </p>
        )}

        {session === "not-configured" && (
          <div className="rounded-xl border border-border bg-card p-6">
            <h2 className="font-semibold">Admin access is not configured</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Set ADMIN_PASSWORD and ADMIN_SESSION_SECRET in the server
              environment, then redeploy.
            </p>
          </div>
        )}

        {session === "signed-out" && (
          <form
            onSubmit={signIn}
            className="max-w-md space-y-4 rounded-xl border border-border bg-card p-6"
          >
            <div className="space-y-2">
              <Label htmlFor="admin-password">Admin password</Label>
              <Input
                id="admin-password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
                maxLength={256}
              />
            </div>
            {error && (
              <p role="alert" className="text-sm text-destructive">
                {error}
              </p>
            )}
            <Button type="submit" disabled={busy}>
              {busy ? "Signing in…" : "Sign in"}
            </Button>
          </form>
        )}

        {session === "signed-in" && (
          <section>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-xl font-semibold">
                Submissions ({registrations.length})
              </h2>
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="secondary"
                  disabled={loadingRows}
                  onClick={() => void loadRegistrations()}
                >
                  {loadingRows ? "Refreshing…" : "Refresh"}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  disabled={busy}
                  onClick={() => void signOut()}
                >
                  Sign out
                </Button>
              </div>
            </div>
            {error && (
              <p role="alert" className="mb-4 text-sm text-destructive">
                {error}
              </p>
            )}
            {loadingRows && registrations.length === 0 && (
              <p role="status" className="text-muted-foreground">
                Loading registrations…
              </p>
            )}
            {!loadingRows && registrations.length === 0 && !error && (
              <p className="rounded-xl border border-border bg-card p-6 text-muted-foreground">
                No registrations have been submitted yet.
              </p>
            )}
            <div className="space-y-4">
              {registrations.map((registration) => (
                <article
                  key={registration.id}
                  className="space-y-4 rounded-xl border border-border bg-card p-5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold">
                      {registration.fullName}
                    </h3>
                    <time className="text-sm text-muted-foreground">
                      {new Date(registration.createdAt).toLocaleString()}
                    </time>
                  </div>
                  <dl className="grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
                    <Detail label="Email" value={registration.email} />
                    <Detail label="Phone" value={registration.phone} />
                    <Detail label="City" value={registration.city} />
                    <Detail label="Age range" value={registration.ageRange} />
                    <Detail
                      label="Institution"
                      value={registration.institution}
                    />
                    <Detail label="Status" value={registration.status} />
                    <Detail
                      label="Interests"
                      value={registration.interests.join(", ")}
                    />
                    <Detail
                      label="Experience"
                      value={registration.experienceLevel}
                    />
                    <Detail
                      label="Attendance"
                      value={registration.attendance}
                    />
                    <Detail
                      label="Hoped outcome"
                      value={registration.hopedOutcome}
                    />
                    <Detail
                      label="Preferred times"
                      value={registration.preferredTimes.join(", ")}
                    />
                    <Detail label="Heard from" value={registration.heardFrom} />
                    <Detail
                      label="Data consent"
                      value={registration.consent ? "Yes" : "No"}
                    />
                    <Detail
                      label="Image consent"
                      value={registration.imageConsent ? "Yes" : "No"}
                    />
                    <Detail
                      label="Expectations"
                      value={registration.expectations}
                    />
                  </dl>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}

function Detail({ label, value }: { label: string; value: string | null }) {
  return (
    <div>
      <dt className="font-medium text-muted-foreground">{label}</dt>
      <dd className="mt-0.5 whitespace-pre-wrap break-words">{value || "—"}</dd>
    </div>
  );
}
