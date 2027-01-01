import { PrismaClient } from "@/lib/generated/prisma";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

/**
 * Prisma gives up on a new connection after 5s and on a free pool slot after
 * 10s, which is too short for cold starts and parallel build workers. Values
 * already set in DATABASE_URL win.
 */
function withTimeouts(url: string | undefined): string | undefined {
  if (!url || !/^postgres(ql)?:\/\//.test(url)) return url;

  const missing = ["connect_timeout", "pool_timeout"].filter(
    (name) => !new RegExp(`[?&]${name}=`).test(url),
  );
  if (missing.length === 0) return url;

  const params = missing.map((name) => `${name}=30`).join("&");
  return `${url}${url.includes("?") ? "&" : "?"}${params}`;
}

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
    datasources: {
      db: {
        url: withTimeouts(process.env.DATABASE_URL),
      },
    },
  });

globalForPrisma.prisma = prisma;
