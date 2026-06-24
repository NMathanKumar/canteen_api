import fs from 'fs';
import path from 'path';

export class BaseRepository<T extends any> {
    private filePath: string;

    constructor(filename: string) {
        this.filePath = path.join(__dirname, '../../data', filename);
        if (!fs.existsSync(this.filePath)) {
            fs.mkdirSync(path.dirname(this.filePath), { recursive: true });
            fs.writeFileSync(this.filePath, JSON.stringify([]));
        }
    }

    readAll(): T[] {
        const data = fs.readFileSync(this.filePath, 'utf-8');
        return JSON.parse(data);
    }

    writeAll(data: T[]): void {
        fs.writeFileSync(this.filePath, JSON.stringify(data, null, 2));
    }
}