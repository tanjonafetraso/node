import { ApiProperty } from "@nestjs/swagger";
import { Poste } from "src/poste/entities/poste.entity";
import { Entity,PrimaryGeneratedColumn,Column,OneToMany } from "typeorm";
@Entity()
export class User {
    @ApiProperty()
    @PrimaryGeneratedColumn()
    id:number;

    @ApiProperty()
    @Column()
    name:string;

    @ApiProperty()
    @Column()
    email:string;  
    
    @ApiProperty()   
    @Column()
    password: string;

    @ApiProperty({ type: () => [Poste] })
    @OneToMany(() => Poste, (poste) => poste.user)  
    postes:Poste[];
}
