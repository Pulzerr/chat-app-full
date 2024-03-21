import { PrismaClient } from "@prisma/client";
import { constants } from "crypto";

declare global{
    var prisma: PrismaClient | undefined;
};

export const db = globalThis.prisma || new PrismaClient();

if (process.env.NODE_ENV !== "production") globalThis.prisma = db

//hot reload, allowing for realtime updates during development
//allows for access of global object across many environments