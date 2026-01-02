import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';
import { Note } from './Note.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ unique: true, length: 255 })
  email!: string;

  @Column({ length: 255 })
  password_hash!: string;

  @Column({ length: 255, nullable: true })
  encryption_salt?: string;

  @CreateDateColumn()
  created_at!: Date;

  @UpdateDateColumn()
  updated_at!: Date;

  @OneToMany(() => Note, (note) => note.user)
  notes!: Note[];

  // Method to exclude password from JSON responses
  toJSON() {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password_hash, ...user } = this;
    return user;
  }
}
