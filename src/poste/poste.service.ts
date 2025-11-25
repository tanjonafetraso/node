import { Injectable } from '@nestjs/common';
import { CreatePosteDto } from './dto/create-poste.dto';
import { UpdatePosteDto } from './dto/update-poste.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Poste } from './entities/poste.entity';
import { Repository } from 'typeorm';
import { UserService } from 'src/user/user.service';
import { User } from 'src/user/entities/user.entity';

@Injectable()
export class PosteService {
  constructor(
    @InjectRepository(Poste)
     private posteRepository: Repository<Poste>,
     @InjectRepository(User)
     private userRepository: Repository<User>  ) {}
  
 async create(createPosteDto: CreatePosteDto) {
  const user = await this.userRepository.findOneBy({id:createPosteDto.userId});
  if (!user) {
    throw new Error('User not found');
  }else{
    createPosteDto['user'] = user;
    return this.posteRepository.save({
      title:createPosteDto.title,
      description:createPosteDto.description,
      user:user
    });
  }
  
  }

  findAll() {
    return this.posteRepository.find({relations:['user']});
  }

  findOne(id: number) {
    return this.posteRepository.findOneBy({id});
  }

  update(id: number, updatePosteDto: UpdatePosteDto) {
    return this.posteRepository.update(id,updatePosteDto);            
  }

  remove(id: number) {
    return this.posteRepository.delete(id);
  }
}
