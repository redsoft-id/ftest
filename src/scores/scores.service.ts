import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Score } from './score.entity';
import { CreateScoreDto } from './dto/create-score.dto';

@Injectable()
export class ScoresService {
  constructor(
    @InjectRepository(Score)
    private readonly scoresRepository: Repository<Score>,
  ) {}

  create(createScoreDto: CreateScoreDto) {
    const score = this.scoresRepository.create({
      ...createScoreDto,
      ts: new Date(),
    });
    return this.scoresRepository.save(score);
  }

  findAll() {
    return this.scoresRepository.find();
  }
}
