import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { CandidatesService } from './candidates.service';
import { UpdateCandidateDto } from './dto/update-candidate.dto';
import { ChangeCandidateStatusDto } from './dto/change-candidate-status.dto';

@Controller('candidates')
export class CandidatesController {
  constructor(private readonly candidatesService: CandidatesService) {}

  @Get()
  async findAll() {
    return this.candidatesService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.candidatesService.findOne(id);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() dto: UpdateCandidateDto) {
    return this.candidatesService.update(id, dto);
  }

  @Post(':id/status')
  async changeStatus(
    @Param('id') id: string,
    @Body() dto: ChangeCandidateStatusDto,
  ) {
    return this.candidatesService.changeStatus(id, dto);
  }
}