import { getBearsByUser } from "../models/dashboardModel.js";

export async function showCustomerDashboard(req, res, next) {
  try {
    const userId = req.session.user.id;
    const bears = await getBearsByUser(userId);

    res.render("dashboard/customer", {
      title: "My Dashboard",
      user: req.session.user,
      bears
    });
  } catch (error) {
    next(error);
  }
}