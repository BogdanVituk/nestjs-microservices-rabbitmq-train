import { Injectable, type OnModuleDestroy, type OnModuleInit } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/generator/client";

@Injectable()
export class PrismaService extends  PrismaClient implements OnModuleInit, OnModuleDestroy {
  
    private constructor(private readonly configService: ConfigService) {
        const adapter = new PrismaPg({
            connectionString: configService.get<string>('DATABASE_URL'),
        })
        super({ adapter })
    }
}   