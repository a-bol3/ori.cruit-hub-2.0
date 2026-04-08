import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UpdateCandidateDto } from './dto/update-candidate.dto';
import { ChangeCandidateStatusDto } from './dto/change-candidate-status.dto';

@Injectable()
export class CandidatesService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    return this.prisma.candidate.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string) {
    const candidate = await this.prisma.candidate.findUnique({
      where: { id },
      include: {
        identifiers: true,
        conversations: { orderBy: { createdAt: 'desc' } },
        documents: { orderBy: { createdAt: 'desc' } },
        statusHistory: { orderBy: { createdAt: 'desc' } },
        tasks: { orderBy: { createdAt: 'desc' } },
        issues: { orderBy: { createdAt: 'desc' } },
        activities: { orderBy: { createdAt: 'desc' } },
      },
    });

    if (!candidate) {
      throw new NotFoundException('Candidate not found');
    }

    return candidate;
  }

  async update(id: string, dto: UpdateCandidateDto) {
    await this.ensureExists(id);

    const data = {
      ...dto,
      birthDate: dto.birthDate ? new Date(dto.birthDate) : undefined,
      availabilityDate: dto.availabilityDate
        ? new Date(dto.availabilityDate)
        : undefined,
      travelDate: dto.travelDate ? new Date(dto.travelDate) : undefined,
      arrivalDate: dto.arrivalDate ? new Date(dto.arrivalDate) : undefined,
      accommodationDate: dto.accommodationDate
        ? new Date(dto.accommodationDate)
        : undefined,
    };

    const updated = await this.prisma.candidate.update({
      where: { id },
      data,
      include: {
        identifiers: true,
      },
    });

    await this.prisma.candidateActivity.create({
      data: {
        candidateId: id,
        activityType: 'DATA_UPDATED',
        title: 'Candidate data updated',
        description: 'Candidate profile fields were edited.',
      },
    });

    return updated;
  }

  async changeStatus(id: string, dto: ChangeCandidateStatusDto) {
    const candidate = await this.ensureExists(id);

    const updated = await this.prisma.candidate.update({
      where: { id },
      data: {
        status: dto.toStatus,
      },
    });

    await this.prisma.candidateStatusHistory.create({
      data: {
        candidateId: id,
        fromStatus: candidate.status,
        toStatus: dto.toStatus,
        changedById: dto.changedById,
        reason: dto.reason,
      },
    });

    await this.prisma.candidateActivity.create({
      data: {
        candidateId: id,
        activityType: 'STATUS_CHANGED',
        title: `Candidate status changed to ${dto.toStatus}`,
        description: dto.reason || null,
      },
    });

    return updated;
  }

  private async ensureExists(id: string) {
    const candidate = await this.prisma.candidate.findUnique({
      where: { id },
    });

    if (!candidate) {
      throw new NotFoundException('Candidate not found');
    }

    return candidate;
  }
}