import { prisma } from '../../utils/db';
import { ApiError, ErrorCode } from '../../types/api';
import { OrderStatus, Role } from '@prisma/client';

export class OrderService {
  /**
   * Get orders for a specific user based on their role
   */
  static async listOrders(
    userId: string,
    roles: Role[],
    options: {
      status?: OrderStatus;
      skip?: number;
      take?: number;
    } = {}
  ) {
    const { status, skip = 0, take = 20 } = options;

    const isAdmin = roles.includes(Role.ADMIN);
    const isArtisan = roles.includes(Role.ARTISAN);

    let where: any = {};

    if (status) {
      where.status = status;
    }

    if (isAdmin) {
      // Admins see everything
    } else if (isArtisan) {
      // Artisans see orders containing their products
      where.items = {
        some: {
          variant: {
            product: {
              artisan_id: userId
            }
          }
        }
      };
    } else {
      // Customers see their own orders
      where.user_id = userId;
    }

    const [total, orders] = await Promise.all([
      prisma.order.count({ where }),
      prisma.order.findMany({
        where,
        skip,
        take,
        orderBy: { created_at: 'desc' },
        include: { items: true }
      })
    ]);

    return { total, orders, skip, take };
  }

  /**
   * Get single order by ID
   */
  static async getOrderById(userId: string, roles: Role[], orderId: string) {
    const order = await prisma.order.findUnique({
      where: { id: orderId },
      include: {
        items: {
          include: { variant: { include: { product: true } } }
        },
        user: { select: { id: true, email: true } },
        payments: true
      }
    });

    if (!order) {
      throw new ApiError(ErrorCode.NOT_FOUND, 'Order not found', 404);
    }

    const isAdmin = roles.includes(Role.ADMIN);
    const isOwner = order.user_id === userId;
    const isArtisanOwner = order.items.some(i => i.variant.product.artisan_id === userId);

    if (!isAdmin && !isOwner && !isArtisanOwner) {
      throw new ApiError(ErrorCode.FORBIDDEN, 'You do not have permission to view this order', 403);
    }

    // Filter items to only show the artisan's products if they aren't admin/owner
    if (!isAdmin && !isOwner && isArtisanOwner) {
       order.items = order.items.filter(i => i.variant.product.artisan_id === userId);
       // Remove sensitive info like total subtotal if we are splitting orders (MVP: just filter items)
       // order.shipping_address = null; // Maybe hide shipping address if needed
    }

    return order;
  }

  /**
   * Update order status with valid state transitions.
   */
  static async updateOrderStatus(userId: string, roles: Role[], orderId: string, newStatus: OrderStatus) {
    const isAdmin = roles.includes(Role.ADMIN);
    const isArtisan = roles.includes(Role.ARTISAN);

    if (!isAdmin && !isArtisan) {
      throw new ApiError(ErrorCode.FORBIDDEN, 'Only admins and artisans can update order status', 403);
    }

    const order = await prisma.order.findUnique({ where: { id: orderId } });

    if (!order) {
      throw new ApiError(ErrorCode.NOT_FOUND, 'Order not found', 404);
    }

    // Basic state machine validation
    const validTransitions: Record<OrderStatus, OrderStatus[]> = {
      PENDING: [OrderStatus.PROCESSING, OrderStatus.CANCELLED],
      PROCESSING: [OrderStatus.SHIPPED, OrderStatus.CANCELLED],
      SHIPPED: [OrderStatus.DELIVERED, OrderStatus.RETURNED],
      DELIVERED: [OrderStatus.RETURNED],
      CANCELLED: [],
      RETURNED: []
    };

    if (!validTransitions[order.status].includes(newStatus)) {
      throw new ApiError(ErrorCode.VALIDATION_ERROR, `Invalid transition from ${order.status} to ${newStatus}`, 400);
    }

    return await prisma.order.update({
      where: { id: orderId },
      data: { status: newStatus }
    });
  }
}
