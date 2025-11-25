import { ApiProperty } from "@nestjs/swagger";

export class CreatePosteDto {

        @ApiProperty() 
        title: string;
        @ApiProperty() 
        description: string;
        @ApiProperty() 
        userId: number;
}
