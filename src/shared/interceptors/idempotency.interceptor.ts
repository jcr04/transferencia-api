import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { IdempotencyKey } from '../../domain/entities/idempotency-key.entity';
import { Observable, of } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable()
export class IdempotencyInterceptor implements NestInterceptor {
  constructor(
    @InjectRepository(IdempotencyKey)
    private readonly repo: Repository<IdempotencyKey>,
  ) {}

  async intercept(context: ExecutionContext, next: CallHandler): Promise<Observable<any>> {
    const req = context.switchToHttp().getRequest();
    const key: string | undefined = req.headers['idempotency-key'];
    if (!key) return next.handle();

    const endpoint = req.route?.path ?? req.url;
    const method = req.method;

    const existing = await this.repo.findOne({ where: { key, endpoint, method } });
    if (existing) {
      return of(JSON.parse(existing.responseBody));
    }

    return next.handle().pipe(
      tap(async (response) => {
        const entity = this.repo.create({
          key, endpoint, method,
          responseBody: JSON.stringify(response),
        });
        await this.repo.save(entity);
      }),
    );
  }
}