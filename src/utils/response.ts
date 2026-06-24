export const formatResponse = (res: any, status: number, message: string, data: any = null) => {
    return res.status(status).json({
        success: status >= 200 && status < 300,
        message,
        data
    });
};