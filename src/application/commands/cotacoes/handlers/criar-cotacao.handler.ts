import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { CriarCotacaoCommand } from '../criar-cotacao.command';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cotacao, CotacaoStatus } from '../../../../domain/entities/cotacao.entity';
import { PricingService } from '../../../services/pricing.service';

@CommandHandler(CriarCotacaoCommand)
export class CriarCotacaoHandler implements ICommandHandler<CriarCotacaoCommand> {
  constructor(
    @InjectRepository(Cotacao) private readonly repo: Repository<Cotacao>,
    private readonly pricing: PricingService,
  ) {}

  async execute(cmd: CriarCotacaoCommand) {
    const baseRate = 5.40;
    const spreadBps = 120;
    const feeFixedBRL = 5.90;
    const iofPct = 1.1;

    const priced = this.pricing.price({
      amountUSD: cmd.amountSource,
      baseRate,
      spreadBps,
      feeFixedBRL,
      iofPct,
    });

    const expiresAt = new Date(Date.now() + 60_000);

    const q = this.repo.create({
      fromCurrency: cmd.fromCurrency,
      toCurrency: cmd.toCurrency,
      baseRate,
      spreadBps,
      rateApplied: priced.rateApplied,
      amountSource: cmd.amountSource,
      amountTarget: priced.amountBRL,
      feeFixed: feeFixedBRL,
      iofPct,
      expiresAt,
      status: CotacaoStatus.ACTIVE,
    });

    return await this.repo.save(q);
  }
}