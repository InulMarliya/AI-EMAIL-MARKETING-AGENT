import fs from 'fs/promises';
import path from 'path';

const filePath = path.resolve(process.cwd(), 'server', 'data', 'users.json');

class UserModel {
  static async readData() {
    const text = await fs.readFile(filePath, 'utf8');
    return JSON.parse(text || '[]');
  }

  static async writeData(data) {
    await fs.writeFile(filePath, JSON.stringify(data, null, 2));
  }

  static async create({ name, email, password }) {
    const data = await this.readData();
    const user = {
      id: Date.now().toString(),
      name,
      email,
      password,
      resetToken: null,
      createdAt: new Date().toISOString(),
    };
    data.push(user);
    await this.writeData(data);
    return user;
  }

  static async findByEmail(email) {
    const data = await this.readData();
    return data.find((user) => user.email.toLowerCase() === email.toLowerCase());
  }

  static async findById(id) {
    const data = await this.readData();
    return data.find((user) => user.id === id);
  }

  static async storeResetToken(id, resetToken) {
    const data = await this.readData();
    const user = data.find((item) => item.id === id);
    if (user) {
      user.resetToken = resetToken;
      await this.writeData(data);
    }
  }

  static async findByResetToken(resetToken) {
    const data = await this.readData();
    return data.find((user) => user.resetToken === resetToken);
  }

  static async updatePassword(id, password) {
    const data = await this.readData();
    const user = data.find((item) => item.id === id);
    if (user) {
      user.password = password;
      user.resetToken = null;
      await this.writeData(data);
    }
  }
}

export default UserModel;
