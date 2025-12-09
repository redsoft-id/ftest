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

  topScores(limit: number = 10) {
    return this.scoresRepository
      .createQueryBuilder('score')
      .select('score.player_id', 'player_id')
      .addSelect('player.name', 'name')
      .addSelect('score.score', 'score')
      .leftJoin('score.player', 'player')
      .orderBy('score.score', 'DESC')
      .limit(limit)
      .getRawMany();
  }
}
