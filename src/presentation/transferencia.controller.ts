import {
  Body, Controller, Get, Param, Post, Query,
  UseInterceptors,
} from '@nestjs/common';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { ApiOkResponse, ApiCreatedResponse, ApiBadRequestResponse, ApiTags, ApiParam } from '@nestjs/swagger';
import { ListarTransferenciasDto } from '../application/dtos/listar-transferencias.dto';
import { GetTransferenciasQuery } from '../application/queries/get-transferencias.query';
import { GetTransferenciaPorIdQuery } from '../application/queries/get-transferencia-por-id.query';
import { CriarTransferenciaRobustaCommand } from 'src/application/commands/transferencia/criar-transferencia-robusta.command';
import { CriarTransferenciaRobustaDto } from 'src/application/dtos/criar-transferencia-robusta.dto';
import { IdempotencyInterceptor } from 'src/shared/interceptors/idempotency.interceptor';

@ApiTags('Transferências')
@Controller('transferencias')
export class TransferenciaController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  @Get()
  @ApiOkResponse({ description: 'Lista paginada de transferências.' })
  async listar(@Query() q: ListarTransferenciasDto) {
    return this.queryBus.execute(new GetTransferenciasQuery(q.page, q.pageSize));
  }

  @Get(':id')
  @ApiParam({ name: 'id', example: '3f2504e0-4f89-11d3-9a0c-0305e82c3301' })
  @ApiOkResponse({ description: 'Detalhe da transferência.' })
  async obterPorId(@Param('id') id: string) {
    return this.queryBus.execute(new GetTransferenciaPorIdQuery(id));
  }

  @Post('robusta')
  @UseInterceptors(IdempotencyInterceptor)
  @ApiCreatedResponse({ description: 'Transferência criada com sucesso (quote + validações).' })
  @ApiBadRequestResponse({ description: 'Payload inválido ou cotação inválida.' })
  async criarRobusta(@Body() dto: CriarTransferenciaRobustaDto) {
    return this.commandBus.execute(
      new CriarTransferenciaRobustaCommand(dto.clientId, dto.beneficiaryId, dto.quoteId),
    );
  }
}
