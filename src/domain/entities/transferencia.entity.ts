import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, VersionColumn } from 'typeorm';
import { Currency } from '../value-objects/currency';

export enum TransferStatus {
  INITIATED = 'INITIATED',
  FUNDS_RECEIVED = 'FUNDS_RECEIVED',
  CONVERTED = 'CONVERTED',
  PAYOUT_PENDING = 'PAYOUT_PENDING',
  COMPLETED = 'COMPLETED',
  CANCELED = 'CANCELED',
  EXPIRED = 'EXPIRED',
  FAILED = 'FAILED',
}

@Entity('transferencias')
export class Transferencia {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uniqueidentifier' })
  clientId: string;

  @Column({ type: 'uniqueidentifier' })
  beneficiaryId: string;

  @Column({ type: 'uniqueidentifier' })
  quoteId: string;

  @Column({ type: 'varchar', length: 3 })
  fromCurrency: Currency;

  @Column({ type: 'varchar', length: 3 })
  toCurrency: Currency;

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

  @Column('decimal', { precision: 18, scale: 2 })
  iofValue: number;

  @Column('decimal', { precision: 18, scale: 2 })
  totalDebitBRL: number;

  @Column({ type: 'varchar', length: 20 })
  status: TransferStatus;

  @VersionColumn()
  version: number;

  @CreateDateColumn({ type: 'datetime2' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'datetime2' })
  updatedAt: Date;
}