import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { GetTransferenciaPorIdQuery } from '../get-transferencia-por-id.query';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Transferencia } from '../../../domain/entities/transferencia.entity';
import { NotFoundException } from '@nestjs/common';

@QueryHandler(GetTransferenciaPorIdQuery)
export class GetTransferenciaPorIdHandler implements IQueryHandler<GetTransferenciaPorIdQuery> {
  constructor(@InjectRepository(Transferencia) private readonly repo: Repository<Transferencia>) {}

  async execute(query: GetTransferenciaPorIdQuery) {
    const item = await this.repo.findOne({ where: { id: query.id } });
    if (!item) throw new NotFoundException('Transferência não encontrada.');
    return item;
  }
}
