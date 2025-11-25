import { ApiProperty } from "@nestjs/swagger";
import { User } from "src/user/entities/user.entity";
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from "typeorm";

@Entity()
export class Poste {
    @ApiProperty()  
    @PrimaryGeneratedColumn()
    id: number;

    @ApiProperty() 
    @Column()
    title: string;

    @ApiProperty() 
    @Column()
    description: string;

    @ApiProperty({ type: () => User })
    @ManyToOne(() => User, (user) => user.postes, { onDelete: 'CASCADE' })
    user: User;

}
