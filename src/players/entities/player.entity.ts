import { Column, Model, Table } from 'sequelize-typescript';

@Table
export class Player extends Model {
  @Column
  name!: string;

  @Column
  position!: string;

  @Column
  teamId!: number;
}
