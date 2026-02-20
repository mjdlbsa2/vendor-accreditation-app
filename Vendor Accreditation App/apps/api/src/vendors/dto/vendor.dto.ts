import { IsString, IsOptional, IsEmail, IsNumber, IsDecimal, IsEnum } from 'class-validator';
import { VendorStatus } from '@prisma/client';

export class CreateVendorDto {
  @IsString()
  vendorCode: string;

  @IsString()
  vendorName: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsString()
  businessType: string;

  @IsString()
  @IsOptional()
  contactPersonName?: string;

  @IsEmail()
  @IsOptional()
  contactEmail?: string;

  @IsString()
  @IsOptional()
  contactPhone?: string;

  @IsString()
  @IsOptional()
  businessAddress?: string;

  @IsString()
  @IsOptional()
  city?: string;

  @IsString()
  @IsOptional()
  province?: string;

  @IsString()
  @IsOptional()
  postalCode?: string;

  @IsString()
  @IsOptional()
  country?: string;

  @IsString()
  @IsOptional()
  website?: string;

  @IsString()
  @IsOptional()
  businessRegistration?: string;

  @IsString()
  @IsOptional()
  taxId?: string;

  @IsNumber()
  @IsOptional()
  yearsInBusiness?: number;

  @IsDecimal()
  @IsOptional()
  annualRevenue?: string;
}

export class UpdateVendorDto {
  @IsString()
  @IsOptional()
  vendorName?: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsString()
  @IsOptional()
  businessType?: string;

  @IsString()
  @IsOptional()
  contactPersonName?: string;

  @IsEmail()
  @IsOptional()
  contactEmail?: string;

  @IsString()
  @IsOptional()
  contactPhone?: string;

  @IsString()
  @IsOptional()
  businessAddress?: string;

  @IsString()
  @IsOptional()
  city?: string;

  @IsString()
  @IsOptional()
  province?: string;

  @IsString()
  @IsOptional()
  postalCode?: string;

  @IsString()
  @IsOptional()
  country?: string;

  @IsString()
  @IsOptional()
  website?: string;

  @IsNumber()
  @IsOptional()
  yearsInBusiness?: number;

  @IsDecimal()
  @IsOptional()
  annualRevenue?: string;
}

export class UpdateVendorStatusDto {
  @IsEnum(VendorStatus)
  status: VendorStatus;

  @IsString()
  @IsOptional()
  remarks?: string;
}
