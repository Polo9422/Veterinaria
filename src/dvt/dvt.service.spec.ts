import { Test, TestingModule } from '@nestjs/testing';
import { DvtService } from './dvt.service';

describe('DvtService', () => {
  let service: DvtService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [DvtService],
    }).compile();

    service = module.get<DvtService>(DvtService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
