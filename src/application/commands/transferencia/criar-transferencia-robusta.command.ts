export class CriarTransferenciaRobustaCommand {
  constructor(
    public readonly clientId: string,
    public readonly beneficiaryId: string,
    public readonly quoteId: string,
  ) {}
}