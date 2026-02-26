import { Type } from "class-transformer"
import { IsArray, IsBoolean, IsInt, IsNotEmpty, IsString } from "class-validator"

class OrderDto {
    @IsString()
    public orderId: string

    @IsInt()
    public price: number

    @IsInt()
    public quantity: number
}

export class InitPaymentRequest {
    
    @IsString()
    @IsNotEmpty()
    public screeningId: string

    @IsArray()
    @Type(() => OrderDto)
    public orders: OrderDto[]

    @IsString()
    public paymentMethod: string    

    @IsBoolean()
    public savePaymentMethod: boolean
}