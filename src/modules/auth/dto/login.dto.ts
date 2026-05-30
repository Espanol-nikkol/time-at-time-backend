import { ApiProperty } from '@nestjs/swagger';

export class LoginDto {
  @ApiProperty({ example: 'test@test.test' })
  email: string;
  @ApiProperty({ example: '1234567890' })
  password: string;
}
