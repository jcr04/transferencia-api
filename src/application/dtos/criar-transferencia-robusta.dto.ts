import { Matches } from 'class-validator';

import { ApiProperty } from '@nestjs/swagger';
const GUID_REGEX = /^[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}$/;

export class CriarTransferenciaRobustaDto {
@ApiProperty({ format: 'uuid' })
  @Matches(GUID_REGEX)
  clientId: string;
@ApiProperty({ format: 'uuid' })
  @Matches(GUID_REGEX)
  beneficiaryId: string;
@ApiProperty({ format: 'uuid' })
  @Matches(GUID_REGEX)
  quoteId: string;
}
