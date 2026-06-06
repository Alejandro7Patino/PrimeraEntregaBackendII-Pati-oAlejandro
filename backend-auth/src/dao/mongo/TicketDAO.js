const Ticket = require('../../models/Ticket');

class TicketDAO {
  async create(data) {
    const ticket = new Ticket(data);
    await ticket.save();
    return ticket.toObject();
  }

  async getByCode(code) {
    return Ticket.findOne({ code }).lean();
  }

  async getByPurchaser(email) {
    return Ticket.find({ purchaser: email }).lean();
  }
}

module.exports = new TicketDAO();
