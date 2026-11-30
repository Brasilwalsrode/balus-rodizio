import { eq } from "drizzle-orm";
import { db } from "@/db";
import { inquiries } from "@/db/schema";
import { ensureDatabase } from "@/db/ensure";
import {
  isAdminAuthorized,
  unauthorizedResponse,
} from "@/lib/admin-auth";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const ALLOWED_STATUSES = new Set([
  "offen",
  "bestaetigt",
  "abgelehnt",
]);

type Context = {
  params: Promise<{ id: string }>;
};

function json(data: unknown, status = 200) {
  return Response.json(data, {
    status,
    headers: {
      "Cache-Control": "no-store",
    },
  });
}

// Admin-Passwortschutz
function checkAdmin(request: Request): Response | null {
  if (!isAdminAuthorized(request)) {
    return unauthorizedResponse();
  }

  const origin = request.headers.get("origin");

  if (
    request.headers.get("sec-fetch-site") === "cross-site" ||
    (origin !== null &&
      origin !== new URL(request.url).origin)
  ) {
    return json(
      {
        ok: false,
        error: "Unzulässiger Zugriff.",
      },
      403
    );
  }

  return null;
}

// Buchungsanfrage bearbeiten
export async function PATCH(
  request: Request,
  context: Context
) {
  const denied = checkAdmin(request);
  if (denied) return denied;

  try {
    const { id } = await context.params;
    const numericId = Number(id);

    if (!Number.isInteger(numericId) || numericId < 1) {
      return json(
        {
          ok: false,
          error: "Ungültige Anfrage-ID.",
        },
        400
      );
    }

    const body = await request.json();

    const nextStatus =
      body.status !== undefined
        ? String(body.status).trim()
        : undefined;

    const nextAdminNote =
      body.adminNote !== undefined
        ? String(body.adminNote).trim()
        : undefined;

    if (
      nextStatus !== undefined &&
      !ALLOWED_STATUSES.has(nextStatus)
    ) {
      return json(
        {
          ok: false,
          error: "Ungültiger Buchungsstatus.",
        },
        400
      );
    }

    await ensureDatabase();

    const updateFields: {
      status?: string;
      adminNote?: string;
      updatedAt: Date;
    } = {
      updatedAt: new Date(),
    };

    if (nextStatus !== undefined) {
      updateFields.status = nextStatus;
    }

    if (nextAdminNote !== undefined) {
      updateFields.adminNote = nextAdminNote;
    }

    const [updated] = await db
      .update(inquiries)
      .set(updateFields)
      .where(eq(inquiries.id, numericId))
      .returning();

    if (!updated) {
      return json(
        {
          ok: false,
          error: "Buchungsanfrage nicht gefunden.",
        },
        404
      );
    }

    return json({
      ok: true,
      inquiry: updated,
    });

  } catch {
    return json(
      {
        ok: false,
        error:
          "Status der Buchungsanfrage konnte nicht aktualisiert werden.",
      },
      500
    );
  }
}

// Buchungsanfrage löschen
export async function DELETE(
  request: Request,
  context: Context
) {
  const denied = checkAdmin(request);
  if (denied) return denied;

  try {
    const { id } = await context.params;
    const numericId = Number(id);

    if (!Number.isInteger(numericId) || numericId < 1) {
      return json(
        {
          ok: false,
          error: "Ungültige Anfrage-ID.",
        },
        400
      );
    }

    await ensureDatabase();

    const [deleted] = await db
      .delete(inquiries)
      .where(eq(inquiries.id, numericId))
      .returning({
        id: inquiries.id,
      });

    if (!deleted) {
      return json(
        {
          ok: false,
          error: "Buchungsanfrage nicht gefunden.",
        },
        404
      );
    }

    return json({
      ok: true,
      id: deleted.id,
    });

  } catch {
    return json(
      {
        ok: false,
        error: "Eintrag konnte nicht gelöscht werden.",
      },
      500
    );
  }
}
