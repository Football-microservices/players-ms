import { Module } from '@nestjs/common';
import { PlayersService } from './players.service';
import { PlayersController } from './players.controller';
import { Player } from './entities/player.entity';
import { SequelizeModule } from '@nestjs/sequelize/dist/sequelize.module';

@Module({
  imports: [
    SequelizeModule.forFeature([Player])
  ],
  controllers: [PlayersController],
  providers: [PlayersService],
})
export class PlayersModule {}
