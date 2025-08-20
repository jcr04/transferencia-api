import { IsNumber, IsPositive } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CriarTransferenciaDto {
  @ApiProperty({ example: 100.00, description: 'Valor em dólar' })
  @IsNumber()
  @IsPositive()
  valorDolar: number;

  @ApiProperty({ example: 5.12, description: 'Taxa de câmbio aplicada' })
  @IsNumber()
  @IsPositive()
  taxaCambio: number;
}