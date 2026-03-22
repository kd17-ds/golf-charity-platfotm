import axios from 'axios';

const api = axios.create({
  baseURL: (import.meta.env.VITE_API_URL || 'http://localhost:5000') + '/api',
  withCredentials: true,
});

// ─── Auth ─────────────────────────────────────────────────────
export class AuthApi {
  static login(data)    { return api.post('/auth/login', data) }
  static register(data) { return api.post('/auth/register', data) }
  static logout()       { return api.post('/auth/logout') }
  static me()           { return api.get('/auth/me') }
}

// ─── Scores ───────────────────────────────────────────────────
export class ScoresApi {
  static getAll()         { return api.get('/scores').then(r => r.data) }
  static add(data)        { return api.post('/scores', data) }
  static update(id, data) { return api.put(`/scores/${id}`, data) }
  static delete(id)       { return api.delete(`/scores/${id}`) }
}

// ─── Charities ────────────────────────────────────────────────
export class CharitiesApi {
  static getAll()              { return api.get('/charities').then(r => r.data) }
  static getOne(id)            { return api.get(`/charities/${id}`).then(r => r.data) }
  static updateUserCharity(data) { return api.put('/user/charity', data) }
}

// ─── Subscriptions ────────────────────────────────────────────
export class SubscriptionsApi {
  static createCheckout(plan) { return api.post('/subscriptions/create-checkout', { plan }) }
  static getStatus()          { return api.get('/subscriptions/status') }
}

// ─── Draws ────────────────────────────────────────────────────
export class DrawsApi {
  static getAll()   { return api.get('/draws').then(r => r.data) }
  static getOne(id) { return api.get(`/draws/${id}`).then(r => r.data) }
}

// ─── Admin ────────────────────────────────────────────────────
export class AdminApi {
  // Users
  static getUsers()               { return api.get('/admin/users').then(r => r.data) }
  static updateUser(id, data)     { return api.put(`/admin/users/${id}`, data) }
  static deleteUser(id)           { return api.delete(`/admin/users/${id}`) }

  // Draws
  static getDraws()          { return api.get('/admin/draws').then(r => r.data) }
  static simulateDraw()      { return api.post('/admin/draws/simulate').then(r => r.data) }
  static publishDraw(drawId) { return api.post('/admin/draws/publish', { drawId }).then(r => r.data) }

  // Charities
  static getCharities()          { return api.get('/admin/charities').then(r => r.data) }
  static createCharity(data)     { return api.post('/admin/charities', data) }
  static updateCharity(id, data) { return api.put(`/admin/charities/${id}`, data) }
  static deleteCharity(id)       { return api.delete(`/admin/charities/${id}`) }

  // Winners
  static getWinners()              { return api.get('/admin/winners').then(r => r.data) }
  static verifyWinner(id, status)  { return api.put(`/admin/winners/${id}/verify`, { verificationStatus: status }) }
  static payoutWinner(id)          { return api.put(`/admin/winners/${id}/payout`) }

  // Analytics
  static getAnalytics() { return api.get('/admin/analytics').then(r => r.data) }
}

// ─── User ─────────────────────────────────────────────────────
export class UserApi {
  static getWinnings() { return api.get('/user/winnings').then(r => r.data) }
}
