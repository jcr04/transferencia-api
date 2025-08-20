import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { CriarTransferenciaRobustaCommand } from '../criar-transferencia-robusta.command';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Transferencia, TransferStatus } from '../../../../domain/entities/transferencia.entity';
import { Cotacao, CotacaoStatus } from '../../../../domain/entities/cotacao.entity';
import { LimitPolicy } from '../../../policies/limit.policy';
import { ForbiddenException, ConflictException, BadRequestException } from '@nestjs/common';

@CommandHandler(CriarTransferenciaRobustaCommand)
export class CriarTransferenciaRobustaHandler implements ICommandHandler<CriarTransferenciaRobustaCommand> {
  constructor(
    @InjectRepository(Transferencia) private readonly tRepo: Repository<Transferencia>,
    @InjectRepository(Cotacao) private readonly cRepo: Repository<Cotacao>,
    private readonly limits: LimitPolicy,
  ) {}

  async execute(cmd: CriarTransferenciaRobustaCommand) {
    const quote = await this.cRepo.findOne({ where: { id: cmd.quoteId } });
    if (!quote) throw new BadRequestException('Cotação inválida.');
    if (quote.status !== CotacaoStatus.ACTIVE) throw new ConflictException('Cotação já utilizada/expirada.');
    if (quote.expiresAt.getTime() < Date.now()) {
      quote.status = CotacaoStatus.EXPIRED;
      await this.cRepo.save(quote);
      throw new ConflictException('Cotação expirada.');
    }

    const kycLevel = 'BASIC' as any;
    const todayTotalBRL = 0;
    const monthTotalBRL = 0;
    this.limits.assertWithinLimits(kycLevel, todayTotalBRL, monthTotalBRL, Number(quote.amountTarget));

    const iofValue = Number((quote.amountTarget * (quote.iofPct / 100)).toFixed(2));
    const totalDebitBRL = Number((quote.amountTarget + iofValue + Number(quote.feeFixed)).toFixed(2));

    const t = this.tRepo.create({
      clientId: cmd.clientId,
      beneficiaryId: cmd.beneficiaryId,
      quoteId: quote.id,
      fromCurrency: quote.fromCurrency,
      toCurrency: quote.toCurrency,
      rateApplied: quote.rateApplied,
      amountSource: quote.amountSource,
      amountTarget: quote.amountTarget,
      feeFixed: quote.feeFixed,
      iofPct: quote.iofPct,
      iofValue,
      totalDebitBRL,
      status: TransferStatus.INITIATED,
    });

    const saved = await this.tRepo.save(t);
    quote.status = CotacaoStatus.USED;
    await this.cRepo.save(quote);

    return saved;
  }
}