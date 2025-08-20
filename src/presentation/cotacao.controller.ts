import { Body, Controller, Post, UseInterceptors } from '@nestjs/common';
import { CommandBus } from '@nestjs/cqrs';
import { ApiTags, ApiCreatedResponse } from '@nestjs/swagger';
import { CriarCotacaoDto } from '../application/dtos/criar-cotacao.dto';
import { IdempotencyInterceptor } from '../shared/interceptors/idempotency.interceptor';
import { CriarCotacaoCommand } from 'src/application/commands/cotacoes/criar-cotacao.command';

@ApiTags('Cotações')
@Controller('cotacoes')
@UseInterceptors(IdempotencyInterceptor)
export class CotacaoController {
  constructor(private readonly commandBus: CommandBus) {}

  @Post()
  @ApiCreatedResponse({ description: 'Cotação criada com sucesso.' })
  async criar(@Body() dto: CriarCotacaoDto) {
    return this.commandBus.execute(
      new CriarCotacaoCommand(dto.fromCurrency, dto.toCurrency, dto.amountSource),
    );
  }
}