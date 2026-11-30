import { createHash, timingSafeEqual } from "node:crypto";

export function isAdminAuthorized(request: Request): boolean {
  const password = process.env.ADMIN_PASSWORD;

  if (!password) {
    return false;
  }

  const authorization = request.headers.get("authorization");

  if (!authorization?.startsWith("Basic ")) {
    return false;
  }

  try {
    const decoded = Buffer.from(
      authorization.slice(6),
      "base64"
    ).toString("utf8");

    const separator = decoded.indexOf(":");

    if (separator === -1) {
      return false;
    }

    const username = decoded.slice(0, separator);
    const suppliedPassword = decoded.slice(separator + 1);

    const expected = createHash("sha256")
      .update(password)
      .digest();

    const supplied = createHash("sha256")
      .update(suppliedPassword)
      .digest();

    return (
      username === "admin" &&
      timingSafeEqual(expected, supplied)
    );
  } catch {
    return false;
  }
}

export function unauthorizedResponse(): Response {
  return Response.json(
    { error: "Zugriff verweigert" },
    {
      status: 401,
      headers: {
        "WWW-Authenticate": 'Basic realm="Balus Rodizio Admin", charset="UTF-8"',
        "Cache-Control": "no-store",
      },
    }
  );
}
