//Aqui criamos UM cliente do Prisma e aproveitando ele no projeto inteiro.
//(Isso evitar criar varios clientes quando o Next recarrega o modo de desenvolvimento.)

import { PrismaClient } from "@prisma/client";

const armazemGlobal = globalThis;

export const prisma = armazemGlobal.prisma || new PrismaClient();


if(process.env.NODE_ENV === 'production'){
    armazemGlobal.prisma = prisma;
}