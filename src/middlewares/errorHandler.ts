import { Request, Response, NextFunction } from 'express';
import { formatResponse } from '../utils/response';

export const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
    console.error(err.stack);
    const status = err.statusCode || 500;
    const message = err.message || 'Internal Server Error';
    return formatResponse(res, status, message);
};