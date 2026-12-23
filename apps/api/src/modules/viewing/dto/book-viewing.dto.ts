import { IsUUID, IsDateString } from 'class-validator';

export class BookViewingDto {
  @IsUUID('4', { message: 'Invalid listing ID' })
  listingId: string;

  @IsUUID('4', { message: 'Invalid client profile ID' })
  clientId: string;

  @IsUUID('4', { message: 'Invalid agent profile ID' })
  agentId: string;

  @IsDateString({}, { message: 'Provide a valid ISO date-time string for the viewing' })
  viewingDate: string;
}
