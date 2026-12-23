import { IsUUID, IsEnum, IsString, IsOptional } from 'class-validator';

export class CreateCommLogDto {
  @IsUUID('4', { message: 'Invalid client profile ID' })
  clientId: string;

  @IsUUID('4', { message: 'Invalid agent profile ID' })
  agentId: string;

  @IsEnum(['EMAIL', 'CALL', 'MEETING', 'SMS'], { message: 'Type must be EMAIL, CALL, MEETING, or SMS' })
  commType: string;

  @IsString()
  summary: string;

  @IsOptional()
  @IsString()
  details?: string;
}
