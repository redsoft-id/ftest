import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Player } from './player.entity';
import { CreatePlayerDto } from './dto/create-player.dto';
import { UpdatePlayerDto } from './dto/update-player.dto';

@Injectable()
export class PlayersService {
  constructor(
    @InjectRepository(Player)
    private readonly playersRepository: Repository<Player>,
  ) {}

  create(createPlayerDto: CreatePlayerDto) {
    const player = this.playersRepository.create(createPlayerDto);
    return this.playersRepository.save(player);
  }

  findAll() {
    return this.playersRepository.find();
  }

  findOne(player_id: number) {
    return this.playersRepository.findOneBy({ player_id });
  }

  async update(player_id: number, updatePlayerDto: UpdatePlayerDto) {
    await this.playersRepository.update(player_id, updatePlayerDto);
    return this.playersRepository.findOneBy({ player_id });
  }

  remove(player_id: number) {
    return this.playersRepository.delete(player_id);
  }
}
