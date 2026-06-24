import { BaseRepository } from '../repositories/base.repository';
import { Menu } from '../models/types';
import { v4 as uuidv4 } from 'uuid';

export class MenuService {
    private repo = new BaseRepository<Menu>('menu.json');

    getAll(category?: string, search?: string) {
        let menu = this.repo.readAll();
        if (category) menu = menu.filter((m) => m.category.toLowerCase() === category.toLowerCase());
        if (search) menu = menu.filter((m) => m.name.toLowerCase().includes(search.toLowerCase()));
        return menu;
    }

    getById(id: string) {
        return this.repo.readAll().find((m) => m.foodId === id) || null;
    }

    create(data: Partial<Menu>) {
        const items = this.repo.readAll();
        const newItem: Menu = {
            ...data,
            foodId: uuidv4(),
            available: data.available !== undefined ? data.available : true,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        } as Menu;
        items.push(newItem);
        this.repo.writeAll(items);
        return newItem;
    }

    update(id: string, data: Partial<Menu>) {
        const items = this.repo.readAll();
        const idx = items.findIndex((m) => m.foodId === id);
        if (idx === -1) return null;
        
        items[idx] = { ...items[idx], ...data, updatedAt: new Date().toISOString() };
        this.repo.writeAll(items);
        return items[idx];
    }

    delete(id: string) {
        let items = this.repo.readAll();
        const exists = items.some(m => m.foodId === id);
        if(!exists) return false;
        items = items.filter((m) => m.foodId !== id);
        this.repo.writeAll(items);
        return true;
    }
}