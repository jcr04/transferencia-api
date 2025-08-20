import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { GetTransferenciasQuery } from '../get-transferencias.query';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Transferencia } from '../../../domain/entities/transferencia.entity';


@QueryHandler(GetTransferenciasQuery)
export class GetTransferenciasHandler implements IQueryHandler<GetTransferenciasQuery> {
  constructor(@InjectRepository(Transferencia) private readonly repo: Repository<Transferencia>) {}

  async execute(query: GetTransferenciasQuery) {
    const { page, pageSize } = query;
    const skip = (page - 1) * pageSize;

    const [data, total] = await this.repo.findAndCount({
      order: { id: 'DESC' },
      skip,
      take: pageSize,
    });

    return {
      data,
      pagination: {
        page,
        pageSize,
        total,
        totalPages: Math.ceil(total / pageSize),
      },
    };
  }
}
