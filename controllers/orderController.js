import { getBearByIdForUser } from "../models/bearModel.js";
import {
  createOrderFromBear,
  getOrderByIdForUser,
  getOrdersByUser
} from "../models/orderModel.js";
import { getStatusHistory } from "../models/statusHistoryModel.js";

export async function showCreateOrder(req, res, next) {
  try {
    const bearId = Number(req.query.bearId);

    if (!Number.isInteger(bearId)) {
      const error = new Error("A valid bear is required.");
      error.status = 400;
      return next(error);
    }

    const bear = await getBearByIdForUser(
      bearId,
      req.session.user.id
    );

    if (!bear) {
      const error = new Error("Bear not found.");
      error.status = 404;
      return next(error);
    }

    res.render("orders/new", {
      title: "Create Order",
      bear
    });
  } catch (error) {
    next(error);
  }
}

export async function createOrder(req, res, next) {
  try {
    const bearId = Number(req.body.bearId);

    if (!Number.isInteger(bearId)) {
      const error = new Error("A valid bear is required.");
      error.status = 400;
      return next(error);
    }

    const order = await createOrderFromBear({
      userId: req.session.user.id,
      bearId
    });

    res.redirect(`/orders/${order.id}`);
  } catch (error) {
    next(error);
  }
}

export async function showOrderDetails(req, res, next) {
  try {
    const orderId = Number(req.params.id);

    if (!Number.isInteger(orderId)) {
      const error = new Error("Invalid order ID.");
      error.status = 400;
      return next(error);
    }

    const order = await getOrderByIdForUser(
      orderId,
      req.session.user.id
    );

    if (!order) {
      const error = new Error("Order not found.");
      error.status = 404;
      return next(error);
    }

    const history = await getStatusHistory(orderId);

    res.render("orders/show", {
      title: `Order #${order.id}`,
      order,
      history
    });
  } catch (error) {
    next(error);
  }
}

export async function showCustomerOrders(req, res, next) {
  try {
    const orders = await getOrdersByUser(req.session.user.id);

    res.render("orders/index", {
      title: "My Orders",
      orders
    });
  } catch (error) {
    next(error);
  }
}