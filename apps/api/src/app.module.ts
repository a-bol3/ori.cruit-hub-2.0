import { Module } from '@nestjs/common';
import { HealthController } from './health.controller';
import { CandidatesModule } from './candidates/candidates.module';

@Module({
  imports: [CandidatesModule],
  controllers: [HealthController],
  providers: [],
})
export class AppModule {}