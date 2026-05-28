import { Injectable } from '@nestjs/common';
import { CreatePlayerDto } from './dto/create-player.dto';
import { UpdatePlayerDto } from './dto/update-player.dto';
import { Player } from './entities/player.entity';
import { InjectModel } from '@nestjs/sequelize/dist/common/sequelize.decorators';

@Injectable()
export class PlayersService {
  constructor(
    @InjectModel(Player) 
    private playerModel: typeof Player
  ) {}

  create(createPlayerDto: CreatePlayerDto) {
    return this.playerModel.create(createPlayerDto as any);
  }

  findAll() {
    return this.playerModel.findAll();
  }

  findOne(id: number) {
    return this.playerModel.findByPk(id);
  }

  update(id: number, updatePlayerDto: UpdatePlayerDto) {
    return this.playerModel.update(updatePlayerDto as any, { where: { id } });
  }

  remove(id: number) {
    return this.playerModel.destroy({ where: { id } });
  }
}
