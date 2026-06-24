import { Request, Response } from 'express';
import { MenuService } from '../services/menu.service';
import { formatResponse } from '../utils/response';

const service = new MenuService();

export class MenuController {
    static getAll = (req: Request, res: Response) => {
        const items = service.getAll(req.query.category as string, req.query.search as string);
        formatResponse(res, 200, "Menu retrieved successfully", items);
    };

    static getById = (req: Request, res: Response) => {
        const item = service.getById(req.params.id);
        if (!item) return formatResponse(res, 404, "Food item not found");
        formatResponse(res, 200, "Food item retrieved", item);
    };

    static create = (req: Request, res: Response) => {
        if(!req.body.name || !req.body.price) return formatResponse(res, 400, "Name and price are required");
        const item = service.create(req.body);
        formatResponse(res, 201, "Food created successfully", item);
    };

    static update = (req: Request, res: Response) => {
        const item = service.update(req.params.id, req.body);
        if (!item) return formatResponse(res, 404, "Food item not found");
        formatResponse(res, 200, "Food updated", item);
    };

    static delete = (req: Request, res: Response) => {
        const success = service.delete(req.params.id);
        if (!success) return formatResponse(res, 404, "Food item not found");
        formatResponse(res, 200, "Food deleted");
    };
}