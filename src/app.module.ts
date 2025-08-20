import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TransferenciaModule } from './transferencia.module';

import * as mssqlMsNodeV8 from 'mssql/msnodesqlv8';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mssql',
      driver: mssqlMsNodeV8 as any,
      extra: {
        connectionString:
          'Driver={ODBC Driver 17 for SQL Server};Server=localhost;Database=TransferenciaDB;Trusted_Connection=Yes;TrustServerCertificate=Yes;',
      },
      options: {
        encrypt: true,
        trustServerCertificate: true,
      },
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: true,
    }),
    TransferenciaModule,
  ],
})
export class AppModule {}
