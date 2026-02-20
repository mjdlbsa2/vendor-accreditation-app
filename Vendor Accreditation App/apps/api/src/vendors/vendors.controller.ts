import { Controller, Get, Post, Body, Patch, Param, Delete, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { VendorsService } from './vendors.service';
import { CreateVendorDto, UpdateVendorDto, UpdateVendorStatusDto } from './dto/vendor.dto';
import { VendorStatus } from '@prisma/client';

@ApiTags('Vendors')
@ApiBearerAuth()
@Controller('vendors')
export class VendorsController {
  constructor(private readonly vendorsService: VendorsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new vendor' })
  create(@Body() createVendorDto: CreateVendorDto) {
    // TODO: Get userId from JWT token
    return this.vendorsService.create(createVendorDto, 'system');
  }

  @Get()
  @ApiOperation({ summary: 'Get all vendors' })
  findAll(
    @Query('status') status?: VendorStatus,
    @Query('skip') skip = '0',
    @Query('take') take = '10',
  ) {
    return this.vendorsService.findAll(status, parseInt(skip), parseInt(take));
  }

  @Get('stats')
  @ApiOperation({ summary: 'Get vendor statistics' })
  getStats() {
    return this.vendorsService.getVendorStats();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get vendor by ID' })
  findOne(@Param('id') id: string) {
    return this.vendorsService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update vendor information' })
  update(
    @Param('id') id: string,
    @Body() updateVendorDto: UpdateVendorDto,
  ) {
    // TODO: Get userId from JWT token
    return this.vendorsService.update(id, updateVendorDto, 'system');
  }

  @Patch(':id/status')
  @ApiOperation({ summary: 'Update vendor status' })
  updateStatus(
    @Param('id') id: string,
    @Body() updateStatusDto: UpdateVendorStatusDto,
  ) {
    // TODO: Get userId from JWT token
    return this.vendorsService.updateStatus(
      id,
      updateStatusDto.status,
      'system',
      updateStatusDto.remarks,
    );
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete vendor' })
  remove(@Param('id') id: string) {
    // TODO: Get userId from JWT token
    return this.vendorsService.remove(id, 'system');
  }
}
