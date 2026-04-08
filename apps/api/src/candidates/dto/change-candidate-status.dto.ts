import { IsOptional, IsString } from 'class-validator';

export class ChangeCandidateStatusDto {
  @IsString()
  toStatus!: string;

  @IsOptional()
  @IsString()
  reason?: string;

  @IsOptional()
  @IsString()
  changedById?: string;
}