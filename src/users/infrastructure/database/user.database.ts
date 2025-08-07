import { randomUUID } from "crypto";
import { User } from "../../domain/user";

export class UserDatabase {
  private users: User[] = [
    {
      id: 'e2c338aa-9631-4ca8-ab90-11027b5c8a65',
      name: 'adriano',
      createdAt: new Date(),
      description: 'test node',
      price: 1000
    },
    {
      id: 'bc102f17-6724-4a36-8917-936e6e14ffb3',
      name: 'jose',
      createdAt: new Date(),
      description: 'test node',
      price: 1000
    },
    {
      id: '9e3b3514-3af0-4144-af8a-69d11ed7257c',
      name: 'maria',
      createdAt: new Date(),
      description: 'test node',
      price: 1000
    },
    {
      id: '4fc2fd08-8a11-4a24-ba5d-5b6942836a8e',
      name: 'pedro',
      createdAt: new Date(),
      description: 'test node',
      price: 1000
    },
  ];

  async list(limit:number, offset: number) {
    return this.users.slice(offset, limit);
  }

  async create(user:User) {
    this.users.push(user);
  }

  async delete(id: string) {
    this.users = this.users.filter(user => user.id !== id)
  }

  async update(user: User) {
    this.users = this.users.map((u) => {
      if (u.id === user.id) {
        return { ...u, ...user };
      }
      return u;
    });
  }
}