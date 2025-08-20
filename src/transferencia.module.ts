// src/transferencia.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CqrsModule } from '@nestjs/cqrs';
import { Transferencia } from './domain/entities/transferencia.entity';
import { Cotacao } from './domain/entities/cotacao.entity';
import { IdempotencyKey } from './domain/entities/idempotency-key.entity';
import { TransferenciaController } from './presentation/transferencia.controller';
import { CotacaoController } from './presentation/cotacao.controller';

// handlers
import { CriarCotacaoHandler } from './application/commands/cotacoes/handlers/criar-cotacao.handler';
import { CriarTransferenciaRobustaHandler } from './application/commands/transferencia/handlers/criar-transferencia-robusta.handler';

// Query handlers
import { GetTransferenciasHandler } from './application/queries/handlers/get-transferencias.handler';
import { GetTransferenciaPorIdHandler } from './application/queries/handlers/get-transferencia-por-id.handler';


// services/policies
import { PricingService } from './application/services/pricing.service';
import { LimitPolicy } from './application/policies/limit.policy';


const QueryHandlers = [GetTransferenciasHandler, GetTransferenciaPorIdHandler];
@Module({
  imports: [CqrsModule, TypeOrmModule.forFeature([Transferencia, Cotacao, IdempotencyKey])],
  controllers: [TransferenciaController, CotacaoController],
  providers: [
    ...QueryHandlers,
    PricingService,
    LimitPolicy,
    CriarCotacaoHandler,
    CriarTransferenciaRobustaHandler,
  ],
})
export class TransferenciaModule {}
