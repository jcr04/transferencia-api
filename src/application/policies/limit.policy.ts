import { Injectable, ForbiddenException } from '@nestjs/common';

@Injectable()
export class LimitPolicy {
  private tiers = {
    BASIC: { daily: 10000, monthly: 50000 },
    PLUS: { daily: 50000, monthly: 200000 },
    FULL: { daily: 9999999, monthly: 99999999 },
  };

  assertWithinLimits(kycLevel: keyof LimitPolicy['tiers'], todayTotalBRL: number, monthTotalBRL: number, newAmountBRL: number) {
    const t = this.tiers[kycLevel] ?? this.tiers.BASIC;
    if (todayTotalBRL + newAmountBRL > t.daily) {
      throw new ForbiddenException('Limite diário excedido para o nível KYC.');
    }
    if (monthTotalBRL + newAmountBRL > t.monthly) {
      throw new ForbiddenException('Limite mensal excedido para o nível KYC.');
    }
  }
}