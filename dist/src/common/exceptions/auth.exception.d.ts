import { HttpException } from '@nestjs/common';
export declare class AuthException extends HttpException {
    constructor(message: string);
}
