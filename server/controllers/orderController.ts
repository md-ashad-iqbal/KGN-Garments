import { Request, Response } from 'express';
import { getDbStatus, isDbConnected } from '../config/db.js';
import { INITIAL_PRODUCTS } from '../data/initialProducts.js';
import { OrderModel } from '../models/Order.js';
import { ProductModel } from '../models/Product.js';
import { StoreSettingsModel } from '../models/StoreSettings.js';
import { logActivity } from './adminController.js';

function requirePersistentOrderDb(res: Response): boolean {
  if (isDbConnected()) return true;
  const status = getDbStatus();
  res.status(503).json({
    success: false,
    code: 'DATABASE_UNAVAILABLE',
    message: status.configured
      ? 'Unable to connect to the persistent order database (MongoDB). Please try again or order via WhatsApp (+91 7838359013).'
      : 'Persistent order database (MongoDB) is not configured on this server. Please complete your order via WhatsApp (+91 7838359013).',
  });
  return false;
}

export async function createOrder(req: Request, res: Response): Promise<void> {
  try {
    const userId = req.user?.id;
    if (!userId) {
      res.status(401).json({ success: false, message: 'Unauthorized. Please log in.' });
      return;
    }

    if (!requirePersistentOrderDb(res)) return;

    const { items, shippingAddress, paymentMethod = 'COD' } = req.body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      res.status(400).json({ success: false, message: 'Order must contain at least one item.' });
      return;
    }

    if (
      !shippingAddress ||
      !shippingAddress.fullName ||
      !shippingAddress.street ||
      !shippingAddress.city ||
      !shippingAddress.postalCode
    ) {
      res.status(400).json({ success: false, message: 'Incomplete shipping address provided.' });
      return;
    }

    let freeThreshold = 1499;
    let flatDelivery = 79;
    const settingsDoc = await StoreSettingsModel.findOne({ key: 'primary' }).lean();
    if (settingsDoc) {
      freeThreshold = settingsDoc.freeDeliveryThreshold ?? 1499;
      flatDelivery = settingsDoc.standardDeliveryCharge ?? 79;
    }

    let verifiedSubtotal = 0;
    let verifiedSavings = 0;
    const verifiedItems = [];

    for (const item of items) {
      const qty = Number(item.quantity);
      if (!item.productId || !Number.isFinite(qty) || qty < 1 || qty > 20) {
        res.status(400).json({ success: false, message: 'Invalid item quantity in bag (1–20 allowed).' });
        return;
      }

      const product =
        (await ProductModel.findOne({ id: item.productId }).lean()) ||
        INITIAL_PRODUCTS.find((p) => p.id === item.productId) ||
        null;

      if (!product || product.published === false) {
        res.status(400).json({ success: false, message: `Product not available: ${item.productId}` });
        return;
      }

      const cleanQty = Math.floor(qty);
      const itemTotal = product.price * cleanQty;
      const itemSavings = Math.max(0, product.originalPrice - product.price) * cleanQty;

      verifiedSubtotal += itemTotal;
      verifiedSavings += itemSavings;

      verifiedItems.push({
        productId: product.id,
        name: product.name,
        brand: product.brand,
        price: product.price,
        originalPrice: product.originalPrice,
        quantity: cleanQty,
        selectedSize: item.selectedSize || '32',
        selectedColor: item.selectedColor || product.colors?.[0] || 'Classic Blue',
        image: product.images[0] || '',
      });
    }

    const chosenMethod = paymentMethod === 'STORE_PICKUP' ? 'STORE_PICKUP' : 'COD';
    const deliveryCharge =
      chosenMethod === 'STORE_PICKUP' || verifiedSubtotal >= freeThreshold ? 0 : flatDelivery;
    const total = verifiedSubtotal + deliveryCharge;
    const orderId = `KGN-${Date.now().toString().slice(-6)}-${Math.floor(1000 + Math.random() * 9000)}`;

    const order = await OrderModel.create({
      orderId,
      userId,
      customerName: req.user?.name || shippingAddress.fullName,
      customerEmail: req.user?.email || '',
      items: verifiedItems,
      shippingAddress: {
        fullName: shippingAddress.fullName,
        phone: shippingAddress.phone || '',
        street: shippingAddress.street,
        city: shippingAddress.city,
        state: shippingAddress.state || '',
        postalCode: shippingAddress.postalCode,
      },
      paymentMethod: chosenMethod,
      paymentStatus: 'Pending',
      subtotal: verifiedSubtotal,
      deliveryCharge,
      savings: verifiedSavings,
      total,
      status: 'Processing',
      estimatedDeliveryDate: 'Confirmed via WhatsApp after size check',
    });

    await logActivity({
      action: 'ORDER_PLACED',
      entityType: 'order',
      entityId: orderId,
      summary: `New ${chosenMethod} order request ${orderId} for ₹${total} by ${shippingAddress.fullName}`,
      actorEmail: req.user?.email,
    });

    res.status(201).json({
      success: true,
      message: 'Order request saved. Final confirmation & dispatch via WhatsApp.',
      order,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: (error as Error).message });
  }
}

export async function getMyOrders(req: Request, res: Response): Promise<void> {
  try {
    const userId = req.user?.id;
    if (!userId) {
      res.status(401).json({ success: false, message: 'Unauthorized.' });
      return;
    }

    if (!requirePersistentOrderDb(res)) return;

    const orders = await OrderModel.find({ userId }).sort({ createdAt: -1 }).lean();
    res.json({ success: true, orders });
  } catch (error) {
    res.status(500).json({ success: false, message: (error as Error).message });
  }
}

export async function getOrderById(req: Request, res: Response): Promise<void> {
  try {
    const userId = req.user?.id;
    const orderId = String(req.params.orderId || '');

    if (!userId) {
      res.status(401).json({ success: false, message: 'Unauthorized.' });
      return;
    }

    if (!requirePersistentOrderDb(res)) return;

    const order = await OrderModel.findOne({ orderId }).lean();
    if (!order) {
      res.status(404).json({ success: false, message: 'Order not found.' });
      return;
    }

    if (order.userId !== userId && req.user?.role !== 'admin') {
      res.status(403).json({ success: false, message: 'Access denied. You cannot view this order.' });
      return;
    }

    res.json({ success: true, order });
  } catch (error) {
    res.status(500).json({ success: false, message: (error as Error).message });
  }
}

export async function cancelOrder(req: Request, res: Response): Promise<void> {
  try {
    const userId = req.user?.id;
    const orderId = String(req.params.orderId || '');

    if (!userId) {
      res.status(401).json({ success: false, message: 'Unauthorized.' });
      return;
    }

    if (!requirePersistentOrderDb(res)) return;

    const order = await OrderModel.findOne({ orderId });
    if (!order) {
      res.status(404).json({ success: false, message: 'Order not found.' });
      return;
    }

    if (order.userId !== userId && req.user?.role !== 'admin') {
      res.status(403).json({ success: false, message: 'Access denied.' });
      return;
    }

    if (order.status !== 'Processing' && order.status !== 'Confirmed') {
      res.status(400).json({
        success: false,
        message: `Order cannot be cancelled because it is already "${order.status}".`,
      });
      return;
    }

    order.status = 'Cancelled';
    await order.save();

    await logActivity({
      action: 'ORDER_CANCELLED',
      entityType: 'order',
      entityId: orderId,
      summary: `Order ${orderId} cancelled by user`,
      actorEmail: req.user?.email,
    });

    res.json({
      success: true,
      message: 'Order request cancelled successfully.',
      order,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: (error as Error).message });
  }
}
