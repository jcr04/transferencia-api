import { IsEnum, IsNumber, IsPositive } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Currency } from '../../domain/value-objects/currency';

export class CriarCotacaoDto {
  @ApiProperty({ enum: Currency, example: Currency.USD })
  @IsEnum(Currency)
  fromCurrency: Currency;

  @ApiProperty({ enum: Currency, example: Currency.BRL })
  @IsEnum(Currency)
  toCurrency: Currency;

  @ApiProperty({ example: 499 })
  @IsNumber()
  @IsPositive()
  amountSource: number;
}
