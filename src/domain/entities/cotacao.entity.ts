import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';
import { Currency } from '../value-objects/currency';

export enum CotacaoStatus {
  ACTIVE = 'ACTIVE',
  EXPIRED = 'EXPIRED',
  USED = 'USED',
}

@Entity('cotacoes')
export class Cotacao {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 3 })
  fromCurrency: Currency;

  @Column({ type: 'varchar', length: 3 })
  toCurrency: Currency;

  @Column('decimal', { precision: 18, scale: 6 })
  baseRate: number;

  @Column('int')
  spreadBps: number;

  @Column('decimal', { precision: 18, scale: 6 })
  rateApplied: number;

  @Column('decimal', { precision: 18, scale: 2 })
  amountSource: number;

  @Column('decimal', { precision: 18, scale: 2 })
  amountTarget: number;

  @Column('decimal', { precision: 18, scale: 2, default: 0 })
  feeFixed: number;

  @Column('decimal', { precision: 18, scale: 4, default: 0 })
  iofPct: number;

  @Column('datetime2')
  expiresAt: Date;

  @Column({ type: 'varchar', length: 12, default: CotacaoStatus.ACTIVE })
  status: CotacaoStatus;

  @CreateDateColumn({ type: 'datetime2' })
  createdAt: Date;
}