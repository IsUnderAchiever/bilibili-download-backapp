import { Injectable } from '@nestjs/common';
import axios from 'axios';
import { CreateClientDto } from './dto/create-client.dto';
import { UpdateClientDto } from './dto/update-client.dto';

@Injectable()
export class ClientService {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  create(_createClientDto: CreateClientDto) {
    return 'This action adds a new client';
  }

  findAll() {
    return `This action returns all client`;
  }

  findOne(id: number) {
    return `This action returns a #${id} client`;
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  update(id: number, _updateClientDto: UpdateClientDto) {
    return `This action updates a #${id} client`;
  }

  remove(id: number) {
    return `This action removes a #${id} client`;
  }

  async loginQrcode() {
    try {
      const response = await axios.get(
        'https://passport.bilibili.com/x/passport-login/web/qrcode/generate?go_url=https://www.bilibili.com',
      );
      return response.data;
    } catch (_error) {
      return { error: 'Failed to generate login QR code' };
    }
  }
}
