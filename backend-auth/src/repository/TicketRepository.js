const ticketDAO = require('../dao/mongo/TicketDAO');

class TicketRepository {
  async create(data) {
    return ticketDAO.create(data);
  }

  async getByCode(code) {
    return ticketDAO.getByCode(code);
  }

  async getByPurchaser(email) {
    return ticketDAO.getByPurchaser(email);
  }
}

module.exports = new TicketRepository();
