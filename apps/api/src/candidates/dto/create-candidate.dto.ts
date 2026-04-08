export class CreateCandidateDto {
  firstName!: string;
  lastName!: string;
  email?: string;
  phone?: string;
  preferredCommunicationLanguage?: string;
  secondaryCommunicationLanguage?: string;
}