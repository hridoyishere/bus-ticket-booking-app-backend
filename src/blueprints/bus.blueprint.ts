export interface Sit {
    number: number;
    isBooked: boolean;
    passengerName: string;
    from: string;
    to: string;
}

export interface Bus {
    name: string;
    type: string;
    from: string;
    to: string;
    departure: string;
    arrival: string;
    price: number;
    imageUrl: string;
    sits: number;
}