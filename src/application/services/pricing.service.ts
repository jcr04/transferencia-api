import { Injectable } from '@nestjs/common';

@Injectable()
export class PricingService {
  price(params: {
    amountUSD: number;
    baseRate: number;
    spreadBps: number; 
    feeFixedBRL: number;
    iofPct: number;
  }) {
    const spread = params.spreadBps / 10000;
    const rateApplied = Number(params.baseRate) * (1 + spread);
    const amountBRL = Number(params.amountUSD) * rateApplied;
    const iofValue = amountBRL * (params.iofPct / 100);
    const total = amountBRL + iofValue + params.feeFixedBRL;
    return {
      rateApplied,
      amountBRL: this.fix(amountBRL),
      iofValue: this.fix(iofValue),
      total: this.fix(total),
    };
  }

  private fix(n: number) {
    return Number(n.toFixed(2));
  }
}