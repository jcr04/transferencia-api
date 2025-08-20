import { Currency } from '../../../domain/value-objects/currency';
export class CriarCotacaoCommand {
  constructor(
    public readonly fromCurrency: Currency,
    public readonly toCurrency: Currency,
    public readonly amountSource: number,
  ) {}
}