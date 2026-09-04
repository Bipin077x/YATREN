import { prisma } from '../../utils/db';
import { ApiError, ErrorCode } from '../../types/api';
import { ProductStatus, Role } from '@prisma/client';

export interface CreateProductDTO {
  name: string;
  slug: string;
  description: string;
  categories: string[];
  media?: any;
  origin?: string;
  care_instructions?: string;
  variants: {
    sku: string;
    name?: string;
    price: number;
    currency?: string;
    attributes?: any;
    initial_inventory: number;
  }[];
}

export interface UpdateProductDTO {
  name?: string;
  description?: string;
  categories?: string[];
  status?: ProductStatus;
  media?: any;
  origin?: string;
  care_instructions?: string;
}

export class ProductService {
  /**
   * List products with filtering and pagination.
   */
  static async listProducts(
    options: {
      keyword?: string;
      category?: string;
      artisanId?: string;
      status?: ProductStatus;
      skip?: number;
      take?: number;
    } = {}
  ) {
    const { keyword, category, artisanId, status, skip = 0, take = 20 } = options;

    const where: any = {
      deleted_at: null,
    };

    if (status) {
      where.status = status;
    }

    if (artisanId) {
      where.artisan_id = artisanId;
    }

    if (category) {
      where.categories = { has: category };
    }

    if (keyword) {
      where.OR = [
        { name: { contains: keyword, mode: 'insensitive' } },
        { description: { contains: keyword, mode: 'insensitive' } },
      ];
    }

    const [total, products] = await Promise.all([
      prisma.product.count({ where }),
      prisma.product.findMany({
        where,
        skip,
        take,
        include: {
          artisan: {
            select: { id: true, artisanProfile: { select: { business_name: true } } }
          },
          variants: {
            include: { inventory: true }
          }
        },
        orderBy: { created_at: 'desc' }
      })
    ]);

    return { total, products, skip, take };
  }

  /**
   * Get product by slug.
   */
  static async getProductBySlug(slug: string) {
    const product = await prisma.product.findUnique({
      where: { slug },
      include: {
        artisan: {
          select: { id: true, artisanProfile: { select: { business_name: true } } }
        },
        variants: {
          include: { inventory: true }
        }
      }
    });

    if (!product || product.deleted_at) {
      throw new ApiError(ErrorCode.NOT_FOUND, 'Product not found', 404);
    }

    return product;
  }

  /**
   * Create a new product.
   */
  static async createProduct(artisanId: string, data: CreateProductDTO) {
    // Basic uniqueness check for slug
    const existing = await prisma.product.findUnique({ where: { slug: data.slug } });
    if (existing) {
      throw new ApiError(ErrorCode.VALIDATION_ERROR, 'Product slug already exists', 400);
    }

    // Wrap in transaction to ensure variants and inventory are created together
    return await prisma.$transaction(async (tx) => {
      const product = await tx.product.create({
        data: {
          artisan_id: artisanId,
          name: data.name,
          slug: data.slug,
          description: data.description,
          categories: data.categories,
          media: data.media,
          origin: data.origin,
          care_instructions: data.care_instructions,
          status: ProductStatus.PENDING_REVIEW, // Products require review
        }
      });

      for (const variant of data.variants) {
        // Create variant
        const createdVariant = await tx.productVariant.create({
          data: {
            product_id: product.id,
            sku: variant.sku,
            name: variant.name,
            price: variant.price,
            currency: variant.currency || 'INR',
            attributes: variant.attributes
          }
        });

        // Create initial inventory
        const inventory = await tx.inventory.create({
          data: {
            variant_id: createdVariant.id,
            available: variant.initial_inventory,
          }
        });

        // Log initial inventory transaction
        await tx.inventoryTransaction.create({
          data: {
            inventory_id: inventory.id,
            type: 'ADJUSTMENT',
            quantity: variant.initial_inventory,
          }
        });
      }

      return product;
    });
  }

  /**
   * Update an existing product.
   */
  static async updateProduct(userId: string, productId: string, data: UpdateProductDTO, isAdmin: boolean = false) {
    const product = await prisma.product.findUnique({ where: { id: productId } });

    if (!product || product.deleted_at) {
      throw new ApiError(ErrorCode.NOT_FOUND, 'Product not found', 404);
    }

    // Authorization
    if (!isAdmin && product.artisan_id !== userId) {
      throw new ApiError(ErrorCode.FORBIDDEN, 'You do not have permission to edit this product', 403);
    }

    return await prisma.product.update({
      where: { id: productId },
      data
    });
  }

  /**
   * Soft delete (archive) a product.
   */
  static async deleteProduct(userId: string, productId: string, isAdmin: boolean = false) {
    const product = await prisma.product.findUnique({ where: { id: productId } });

    if (!product || product.deleted_at) {
      throw new ApiError(ErrorCode.NOT_FOUND, 'Product not found', 404);
    }

    if (!isAdmin && product.artisan_id !== userId) {
      throw new ApiError(ErrorCode.FORBIDDEN, 'You do not have permission to delete this product', 403);
    }

    return await prisma.product.update({
      where: { id: productId },
      data: {
        status: ProductStatus.ARCHIVED,
        deleted_at: new Date()
      }
    });
  }
}
