import { IPushingClock, IPushingClockClient } from './pushingClock.interface';

export class PushingClockClient implements IPushingClockClient {

    private time:number
    constructor (theclock:IPushingClock) {
        this.time = theclock.addListener(this)
    }

    notify (t:number) : void {this.time = t}

    getTime () : number {return this.time}
}

// the Observer gets to decide what to do with the notification
export class DifferentClockClient implements IPushingClockClient {
    
    /** TWICE the current time, as reported by the clock */
    private twiceTime:number

    constructor (theclock:IPushingClock) {
        this.twiceTime = theclock.addListener(this) * 2
    }

    /** list of all the notifications received */
    public readonly notifications : number[] = [] // just for fun

    notify(t: number) : void { 
        this.notifications.push(t)
        this.twiceTime =  t * 2 }

    getTime() : number { return (this.twiceTime / 2) }
}
