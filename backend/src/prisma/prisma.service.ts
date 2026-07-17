import { Injectable, OnModuleInit,OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '@prisma/client/extension';
import { PrismaPg } from 'node_modules/@prisma/adapter-pg/dist/index.mjs';


@Injectable()
export class PrismaService 
extends PrismaClient 
implements OnModuleInit, OnModuleDestroy {


    constructor(){
        const adapter = new PrismaPg({
            connectionString: process.env.DATABASE_URL,
        });
        super({
            adapter,
            log: process.env.NODE_ENV === 'development' ? ['query', 'info', 'warn', 'error'] : ['error'],
        });

        const OnModuleInit = async () => {
            await this.$connect();
            console.log("Prisma connected to the database successfully.");
        }
        
        const OnModuleDestroy = async () => {
            await this.$disconnect();
            console.log("Prisma disconnected from the database successfully.");
        }

        const cleanDatabase = async () => {
            if (process.env.NODE_ENV === 'development') {
                throw new Error('Database cleaning is not allowed in development mode.');
            }

            const models = Reflect.ownKeys(this).filter(
                (key) => typeof modelKey === 'string' && !key.startsWith('_'),
            )
        }

    }

}
