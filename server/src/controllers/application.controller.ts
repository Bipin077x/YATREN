import { Request, Response } from 'express';
import { prisma } from '../utils/db';
import { ApiError, ErrorCode } from '../types/api';

export const submitPropertyApplication = async (req: any, res: any) => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      throw new ApiError(ErrorCode.AUTH_REQUIRED, 'User ID is required', 401);
    }

    const {
      property_name,
      property_type,
      description,
      district,
      address,
      city,
      price_per_night,
      capacity,
      amenities,
      contact_phone,
      contact_email,
      check_in_time,
      check_out_time,
      house_rules
    } = req.body;

    if (!property_name || !property_type || !description || !district || !city || !address || !price_per_night || !capacity) {
      throw new ApiError(ErrorCode.VALIDATION_ERROR, 'Missing required fields for property application', 400);
    }

    const application = await prisma.propertyApplication.create({
      data: {
        applicant_id: userId,
        property_name,
        property_type,
        description,
        district,
        address,
        city,
        price_per_night,
        capacity: parseInt(capacity),
        amenities: amenities || [],
        contact_phone,
        contact_email,
        check_in_time,
        check_out_time,
        house_rules
      }
    });

    return res.status(201).json({
      success: true,
      message: 'Property application submitted successfully',
      data: application
    });
  } catch (error) {
    if (error instanceof ApiError) {
      return res.status(error.status).json({ success: false, message: error.message });
    }
    console.error('Error submitting property application:', error);
    return res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

export const submitExperienceApplication = async (req: any, res: any) => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      throw new ApiError(ErrorCode.AUTH_REQUIRED, 'User ID is required', 401);
    }

    const {
      experience_name,
      category,
      description,
      district,
      location,
      duration_minutes,
      price,
      max_group_size,
      languages,
      what_you_will_do,
      meeting_point,
      community_benefit
    } = req.body;

    if (!experience_name || !category || !description || !price || !duration_minutes) {
      throw new ApiError(ErrorCode.VALIDATION_ERROR, 'Missing required fields for experience application', 400);
    }

    const application = await prisma.experienceApplication.create({
      data: {
        applicant_id: userId,
        experience_name,
        category,
        description,
        district: district || 'Unknown',
        location: location || 'Unknown',
        duration_minutes: parseInt(duration_minutes),
        price,
        price_type: 'Per Person', // Defaulting for MVP
        max_group_size: parseInt(max_group_size) || 1,
        difficulty: 'Easy', // Defaulting for MVP
        languages: languages || [],
        what_you_will_do: what_you_will_do || '',
        meeting_point: meeting_point || 'To be communicated',
        community_benefit
      }
    });

    return res.status(201).json({
      success: true,
      message: 'Experience application submitted successfully',
      data: application
    });
  } catch (error) {
    if (error instanceof ApiError) {
      return res.status(error.status).json({ success: false, message: error.message });
    }
    console.error('Error submitting experience application:', error);
    return res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

export const submitArtisanApplication = async (req: any, res: any) => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      throw new ApiError(ErrorCode.AUTH_REQUIRED, 'User ID is required', 401);
    }

    const {
      business_name,
      category,
      description,
      district,
      location_text,
      years_of_exp,
      product_types,
      materials_used,
      images
    } = req.body;

    if (!business_name || !category || !description || !district) {
      throw new ApiError(ErrorCode.VALIDATION_ERROR, 'Missing required fields', 400);
    }

    const application = await prisma.artisanApplication.create({
      data: {
        applicant_id: userId,
        business_name,
        category,
        description,
        district,
        location_text,
        years_of_exp: years_of_exp ? parseInt(years_of_exp) : null,
        product_types: product_types || [],
        materials_used: materials_used || [],
        images: images || [],
        status: 'PENDING'
      }
    });

    return res.status(201).json({
      success: true,
      message: 'Artisan application submitted successfully',
      data: application
    });
  } catch (error) {
    if (error instanceof ApiError) {
      return res.status(error.status).json({ success: false, message: error.message });
    }
    console.error('Error submitting artisan application:', error);
    return res.status(500).json({ success: false, message: 'Internal server error' });
  }
};
