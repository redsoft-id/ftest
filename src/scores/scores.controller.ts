import {
  Controller,
  Get,
  Post,
  Body,
  UseGuards,
  Request,
  ForbiddenException,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { ScoresService } from './scores.service';
import { CreateScoreDto } from './dto/create-score.dto';

@Controller('scores')
export class ScoresController {
  constructor(private readonly scoresService: ScoresService) {}

  @Post()
  // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
  @UseGuards(JwtAuthGuard)
  create(@Body() createScoreDto: CreateScoreDto, @Request() req) {
    // Ensure user can only post score for their own player_id
    // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
    if (createScoreDto.player_id !== req.user.userId) {
      throw new ForbiddenException(
        'You can only post scores for your own account',
      );
    }
    return this.scoresService.create(createScoreDto);
  }

  @Get()
  findAll() {
    return this.scoresService.findAll();
  }

  @Get('leaderboard')
  topScores() {
    return this.scoresService.topScores(10);
  }
}
