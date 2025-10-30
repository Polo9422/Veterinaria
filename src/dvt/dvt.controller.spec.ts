import { Test, TestingModule } from '@nestjs/testing';
import { DvtController } from './dvt.controller';

describe('DvtController', () => {
  let controller: DvtController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DvtController],
    }).compile();

    controller = module.get<DvtController>(DvtController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
