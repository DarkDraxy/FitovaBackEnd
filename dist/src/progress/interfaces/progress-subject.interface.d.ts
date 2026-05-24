import { IProgressObserver } from './progress-observer.interface';
export interface IProgressSubject {
    subscribe(observer: IProgressObserver): void;
    unsubscribe(observer: IProgressObserver): void;
    notify(userId: string): void;
}
